/* ════════════════════════════════════════════════════════════════
   ARM — Salon Audio (Débat radio interactif) v1.0
   ──────────────────────────────────────────────────────────────
   • Module AUTONOME — ne touche à AUCUN code existant
   • S'ajoute automatiquement dans la section Vidéoconférence
   • Auditeurs : entrent micro coupé, lèvent la main pour parler
   • Animateur : entre micro ouvert, peut couper tous les micros
   • Mode audio seul (économise la data sur mobile)
   ──────────────────────────────────────────────────────────────
   INSTALLATION : ajouter dans index.html juste avant </body> :
   <script src="arm-salon-audio.js"></script>
   (à placer APRÈS la ligne de chargement de l'API Jitsi)
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  console.log('[ARM] Salon Audio v1.0 - chargement...');

  var G = '#14a44d', GD = '#e8a800', RD = '#ce1126';
  var CARD = '#0b1827', SURF = '#0f2035', BRD = '#1a2e46';
  var TXT = '#dde6f0', MUT = '#7d92aa';

  var audioApi = null;

  /* ── Construction du bloc HTML du salon audio ──────────────── */
  function buildSalonAudio(){
    var html =
      '<div id="arm-salon-audio" style="margin-top:24px;padding-top:20px;border-top:1px solid ' + BRD + '">' +
        '<h4 style="color:' + G + ';margin:0 0 8px;font-size:17px;font-weight:700">🎤 Salon Audio — Débat ARM</h4>' +
        '<p style="color:' + MUT + ';font-size:14px;margin-bottom:14px;line-height:1.6">' +
          'Espace de débat vocal. Les participants rejoignent <strong>micro coupé</strong> et lèvent la main pour parler. ' +
          'Mode audio seul — économise la connexion. Idéal pour les réunions et débats militants à distance.' +
        '</p>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:12px">' +
          '<div><label style="display:block;font-size:13px;color:' + MUT + ';margin-bottom:6px">Nom du salon</label>' +
            '<input id="armAudioRoom" type="text" value="Debat-ARM-Officiel" style="background:' + SURF + ';border:1px solid ' + BRD + ';border-radius:10px;padding:10px 14px;color:' + TXT + ';font-size:15px;width:100%;box-sizing:border-box;font-family:inherit;outline:none"/></div>' +
          '<div><label style="display:block;font-size:13px;color:' + MUT + ';margin-bottom:6px">Votre prénom</label>' +
            '<input id="armAudioName" type="text" placeholder="Votre prénom" style="background:' + SURF + ';border:1px solid ' + BRD + ';border-radius:10px;padding:10px 14px;color:' + TXT + ';font-size:15px;width:100%;box-sizing:border-box;font-family:inherit;outline:none"/></div>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
          '<button onclick="armRejoindreSalonAudio()" style="background:' + G + ';color:#fff;border:none;border-radius:10px;padding:11px 22px;font-weight:700;cursor:pointer;font-size:14px;font-family:inherit">🎤 Rejoindre le salon (auditeur)</button>' +
          '<button onclick="armAnimerSalonAudio()" style="background:' + GD + ';color:#1a1100;border:none;border-radius:10px;padding:11px 22px;font-weight:700;cursor:pointer;font-size:14px;font-family:inherit">🎙️ Animer le salon (admin)</button>' +
        '</div>' +
        '<div id="armAudioFrame" style="margin-top:16px"></div>' +
      '</div>';
    return html;
  }

  /* ── Lancement du salon ────────────────────────────────────── */
  function lancerSalon(moderateur){
    var roomEl = document.getElementById('armAudioRoom');
    var nameEl = document.getElementById('armAudioName');
    var room = (roomEl && roomEl.value.trim() ? roomEl.value.trim() : 'Debat-ARM-Officiel').replace(/[^A-Za-z0-9\-_]/g, '-');
    var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : (moderateur ? 'Animateur ARM' : 'Auditeur');

    var btnQuit = '<button onclick="armQuitterSalonAudio()" style="background:' + RD + ';color:#fff;border:none;border-radius:8px;padding:6px 14px;cursor:pointer;font-weight:600;font-family:inherit">✕ Quitter</button>';
    var btnMute = moderateur
      ? '<button onclick="armCouperTousMicros()" style="background:' + GD + ';color:#1a1100;border:none;border-radius:8px;padding:6px 14px;cursor:pointer;font-weight:600;font-family:inherit;margin-right:8px">🔇 Couper tous les micros</button>'
      : '';
    var roleLabel = moderateur
      ? ' <span style="color:' + GD + '">· Mode animateur</span>'
      : ' · Auditeur';

    document.getElementById('armAudioFrame').innerHTML =
      '<div style="background:' + CARD + ';border:1px solid ' + BRD + ';border-radius:12px;padding:12px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">' +
          '<div style="color:' + TXT + ';font-size:14px">🎤 Salon : <strong style="color:' + G + '">' + room + '</strong>' + roleLabel + '</div>' +
          '<div>' + btnMute + btnQuit + '</div>' +
        '</div>' +
        '<div id="armAudioJit" style="height:480px;border-radius:8px;overflow:hidden;background:#000"></div>' +
        '<p style="color:' + MUT + ';font-size:13px;margin-top:10px;text-align:center">📱 Partagez ce nom pour inviter : <strong style="color:' + G + '">' + room + '</strong></p>' +
      '</div>';

    if (audioApi){ try{ audioApi.dispose(); }catch(e){} }

    // Fallback iframe si l'API JS Jitsi n'est pas chargée
    if (typeof JitsiMeetExternalAPI === 'undefined'){
      var params = [
        'config.prejoinPageEnabled=false',
        'config.startWithVideoMuted=true',
        'config.startWithAudioMuted=' + (moderateur ? 'false' : 'true'),
        'config.startAudioOnly=true',
        'config.disableDeepLinking=true',
        'interfaceConfig.MOBILE_APP_PROMO=false',
        'userInfo.displayName=' + encodeURIComponent('"' + name + '"')
      ].join('&');
      document.getElementById('armAudioJit').innerHTML =
        '<iframe src="https://meet.jit.si/' + encodeURIComponent(room) + '#' + params + '" style="width:100%;height:100%;border:0" allow="microphone;autoplay"></iframe>';
      return;
    }

    audioApi = new JitsiMeetExternalAPI('meet.jit.si', {
      roomName: room,
      parentNode: document.getElementById('armAudioJit'),
      userInfo: { displayName: name },
      configOverwrite: {
        prejoinPageEnabled: false,
        startAudioOnly: true,                 // audio uniquement
        startWithVideoMuted: true,            // caméra coupée
        startWithAudioMuted: !moderateur,     // auditeurs micro coupé
        disableDeepLinking: true,
        requireDisplayName: false
      },
      interfaceConfigOverwrite: {
        MOBILE_APP_PROMO: false,
        SHOW_JITSI_WATERMARK: false,
        SHOW_WATERMARK_FOR_GUESTS: false
      }
    });

    setTimeout(function(){
      var f = document.getElementById('armAudioFrame');
      if (f) f.scrollIntoView({ behavior:'smooth', block:'start' });
    }, 300);
  }

  /* ── Fonctions globales ────────────────────────────────────── */
  window.armRejoindreSalonAudio = function(){ lancerSalon(false); };
  window.armAnimerSalonAudio = function(){ lancerSalon(true); };

  window.armCouperTousMicros = function(){
    if (audioApi){ try{ audioApi.executeCommand('muteEveryone'); }catch(e){} }
  };

  window.armQuitterSalonAudio = function(){
    if (audioApi){ try{ audioApi.dispose(); }catch(e){} audioApi = null; }
    var f = document.getElementById('armAudioFrame');
    if (f) f.innerHTML = '';
  };

  /* ── Injection dans la section Visio existante ─────────────── */
  function init(){
    try {
      // On cherche le conteneur de la vidéoconférence existante
      var target = document.getElementById('visioFrame');
      if (target && target.parentNode){
        // On insère le salon audio juste après le cadre vidéo existant
        var wrapper = document.createElement('div');
        wrapper.innerHTML = buildSalonAudio();
        target.parentNode.insertBefore(wrapper.firstChild, target.nextSibling);
        console.log('[ARM] ✅ Salon Audio ajouté dans la section Vidéoconférence');
      } else {
        // Si la section Visio n'est pas trouvée, on réessaie plus tard
        console.warn('[ARM] Section Visio non trouvée, nouvelle tentative dans 1s...');
        setTimeout(init, 1000);
      }
    } catch(err){
      console.error('[ARM] Erreur Salon Audio:', err);
    }
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
