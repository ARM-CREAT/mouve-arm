/* ════════════════════════════════════════════════════════════════
   ARM — Nouvelles Fonctionnalités v3.0
   ──────────────────────────────────────────────────────────────
   • S'ajoute SANS toucher au site existant
   • Aucun nom inventé — l'admin remplit les contenus
   • MALI-IA fonctionne sans clé API (FAQ intelligent intégré)
   • Toutes les données sont sauvegardées dans localStorage
   ──────────────────────────────────────────────────────────────
   INSTALLATION : ajouter dans index.html juste avant </body> :
   <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
   <script src="arm-nouvelles.js"></script>
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const G = '#14a44d', GD = '#e8a800', RD = '#ce1126';
  const BG = '#050c1a', CARD = '#0b1827', SURF = '#0f2035', BRD = '#1a2e46';
  const TXT = '#dde6f0', MUT = '#7d92aa';

  /* ── STYLES ──────────────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    .arm-new{background:${BG};padding:54px 20px;border-top:1px solid ${BRD};color:${TXT};font-family:'Outfit','Segoe UI',sans-serif}
    .arm-new h2{color:${TXT};font-size:26px;font-weight:700;margin:0 0 22px}
    .arm-new h3{color:${TXT};font-size:18px;font-weight:700;margin:0 0 14px}
    .arm-new h4{color:${TXT};font-size:16px;font-weight:600;margin:0 0 10px}
    .arm-new p{color:${MUT};line-height:1.6;margin:0 0 8px}
    .arm-wrap{max-width:1200px;margin:0 auto}
    .arm-card{background:${CARD};border:1px solid ${BRD};border-radius:16px;padding:22px 24px}
    .arm-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
    .arm-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
    .arm-grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
    .arm-btn{border:none;border-radius:10px;padding:10px 22px;font-weight:700;cursor:pointer;font-size:14px;font-family:inherit;line-height:1.4;transition:opacity .2s}
    .arm-btn:hover{opacity:.88}
    .arm-btn-g{background:${G};color:#fff}
    .arm-btn-gd{background:${GD};color:#1a1100}
    .arm-btn-rd{background:${RD};color:#fff}
    .arm-btn-out{background:transparent;color:${G};border:1px solid ${G}66}
    .arm-btn-surf{background:${SURF};color:${TXT};border:1px solid ${BRD}}
    .arm-inp{background:${SURF};border:1px solid ${BRD};border-radius:10px;padding:10px 14px;color:${TXT};font-size:15px;width:100%;box-sizing:border-box;font-family:inherit;outline:none}
    .arm-inp:focus{border-color:${G}}
    textarea.arm-inp{min-height:80px;resize:vertical}
    .arm-tag{padding:3px 10px;border-radius:20px;font-size:12px;font-weight:700;display:inline-block}
    .arm-tag-g{background:${G}26;color:${G}}
    .arm-tag-gd{background:${GD}26;color:${GD}}
    .arm-tag-rd{background:${RD}26;color:${RD}}
    .arm-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:22px;border-bottom:1px solid ${BRD};padding-bottom:12px}
    .arm-tab{padding:7px 16px;border-radius:8px;border:none;cursor:pointer;font-size:13px;background:transparent;color:${MUT};font-family:inherit;transition:all .2s}
    .arm-tab.active{background:${G}26;color:${G};font-weight:600}
    .arm-pane{display:none}
    .arm-pane.active{display:block}
    .arm-empty{text-align:center;padding:40px 20px;color:${MUT}}
    .arm-empty-ic{font-size:48px;margin-bottom:12px}
    .arm-map-cont{position:relative;width:100%;padding-top:80%;border-radius:12px;overflow:hidden;background:linear-gradient(175deg,#0e2a40,#0a1f30,#122b1a)}
    .arm-map-cont svg{position:absolute;inset:0;width:100%;height:100%}
    .arm-city-btn{padding:5px 14px;border-radius:20px;border:1px solid ${BRD};background:transparent;color:${MUT};cursor:pointer;font-size:13px;font-family:inherit;transition:all .2s}
    .arm-tv-thumb{background:${SURF};border-radius:10px;height:110px;display:flex;align-items:center;justify-content:center;font-size:40px;margin-bottom:12px;position:relative;cursor:pointer}
    .arm-radio-bar{background:${BRD};border-radius:8px;height:5px;margin-bottom:14px;overflow:hidden}
    .arm-radio-fill{background:linear-gradient(90deg,${G},${GD});height:5px;border-radius:8px;width:0%;transition:width .4s}
    .arm-live{background:${RD};border-radius:6px;padding:4px 10px;font-size:12px;font-weight:700;color:#fff;animation:armPulse 1.5s infinite;display:inline-block}
    @keyframes armPulse{0%,100%{opacity:1}50%{opacity:.55}}
    .arm-chat-box{height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;margin-bottom:16px;padding-right:4px}
    .arm-msg{display:flex;gap:10px;align-items:flex-end}
    .arm-msg.user{flex-direction:row-reverse}
    .arm-msg-av{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
    .arm-msg-txt{max-width:74%;background:${SURF};border:1px solid ${BRD};border-radius:14px 14px 14px 4px;padding:10px 14px;font-size:14px;line-height:1.6;color:${TXT}}
    .arm-msg.user .arm-msg-txt{background:${GD}1f;border-color:${GD}40;border-radius:14px 14px 4px 14px}
    .arm-post{background:${CARD};border:1px solid ${BRD};border-radius:14px;padding:18px 20px;margin-bottom:14px}
    .arm-post-hd{display:flex;gap:12px;align-items:center;margin-bottom:12px}
    .arm-post-av{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;flex-shrink:0;background:${G}26;color:${G}}
    .arm-post-actions{display:flex;gap:8px;padding-top:12px;border-top:1px solid ${BRD};margin-top:12px}
    .arm-post-btn{display:flex;gap:6px;align-items:center;background:${SURF};border:1px solid ${BRD};border-radius:8px;padding:6px 14px;cursor:pointer;color:${MUT};font-family:inherit;font-size:13px;transition:all .2s}
    .arm-post-btn:hover{color:${G};border-color:${G}66}
    .arm-post-btn.liked{background:${GD}1f;border-color:${GD}66;color:${GD}}
    .arm-stat{background:${CARD};border:1px solid ${BRD};border-radius:14px;padding:18px 16px;text-align:center}
    .arm-stat-n{font-size:24px;font-weight:800;margin:6px 0 2px}
    .arm-stat-l{font-size:13px;color:${MUT}}
    .arm-sec-hero{border-radius:14px;padding:22px 20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:20px}
    table.arm-tbl{width:100%;border-collapse:collapse;font-size:14px}
    table.arm-tbl th{padding:10px 14px;text-align:left;font-size:12px;color:${MUT};border-bottom:1px solid ${BRD};font-weight:500}
    table.arm-tbl td{padding:12px 14px;border-bottom:1px solid ${BRD};color:${TXT}}
    .arm-toast{position:fixed;bottom:24px;right:24px;background:${G};color:#fff;padding:14px 22px;border-radius:12px;font-weight:600;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.4)}
    .arm-new-nav-link{color:${TXT};text-decoration:none;padding:6px 12px;border-radius:8px;font-size:14px;display:inline-block;cursor:pointer;transition:color .2s}
    .arm-new-nav-link:hover{color:${G}}
  `;
  document.head.appendChild(style);

  /* ── DONNÉES (sans noms) ─────────────────────────────────── */
  const CITIES = [
    { id:'bamako', name:'Bamako', x:21, y:73, bureaux:12, col:G },
    { id:'kangaba', name:'Kangaba', x:17, y:80, bureaux:4, col:GD },
    { id:'kayes', name:'Kayes', x:8, y:58, bureaux:6, col:RD },
    { id:'sikasso', name:'Sikasso', x:32, y:84, bureaux:8, col:G },
    { id:'gao', name:'Gao', x:75, y:50, bureaux:3, col:GD },
    { id:'tombouctou', name:'Tombouctou', x:49, y:32, bureaux:3, col:RD },
  ];

  /* ── FAQ MALI-IA (réponses pré-programmées) ──────────────── */
  const FAQ = [
    { kw:['bonjour','salut','hi','hello','bonsoir','coucou'], a:"Bonjour ! Je suis MALI-IA, l'assistant officiel de l'ARM. Comment puis-je vous aider ? Vous pouvez me poser des questions sur le programme, l'adhésion, les événements, les sections régionales, les dons, etc." },
    { kw:['adhérer','adhesion','adhésion','inscrire','membre','rejoindre','militant'], a:"L'adhésion à l'ARM est <strong>gratuite</strong>. Rendez-vous dans la section « Adhérer » du site pour remplir le formulaire et recevoir votre carte numérique officielle avec votre numéro d'adhérent unique." },
    { kw:['programme','projet','vision','politique','idéologie','idéal'], a:"Le programme officiel de l'ARM est consultable dans la section « Programme » du site. Il est régulièrement mis à jour par l'administration et porte sur quatre piliers : gouvernance, économie, éducation et cohésion sociale." },
    { kw:['événement','evenement','réunion','reunion','meeting','agenda','congrès','assemblée','mobilisation','manifestation'], a:"Tous les événements ARM (réunions, mobilisations, conférences, campagnes) sont publiés dans la section « Événements ». Consultez-la régulièrement pour ne rien manquer." },
    { kw:['don','donner','soutenir','soutien','financement','financer','contribuer','contribution'], a:"Vous pouvez soutenir l'ARM via la section « Soutenir ». Modes de paiement disponibles : Orange Money, Moov Money, Visa/Mastercard, ou virement bancaire BMS Mali. Un reçu officiel est généré automatiquement." },
    { kw:['contact','téléphone','telephone','email','adresse','siège','siege','localisation','où','ou'], a:"<strong>Siège de l'ARM</strong> : Bamako, Sebenikoro, Rue 530, porte 245.<br><strong>Email</strong> : contact@arm-mali.org<br><strong>Téléphone</strong> : +223 76 30 48 69<br>Vous pouvez aussi envoyer un message via la section « Contact »." },
    { kw:['bamako','kayes','sikasso','gao','tombouctou','kangaba','région','region','section','régional','regional','décentralisation','decentralisation'], a:"L'ARM est présente dans <strong>6 sections régionales</strong> : Bamako, Kangaba, Kayes, Sikasso, Gao et Tombouctou. Consultez la carte interactive du Mali sur cette page pour découvrir les bureaux communaux de chaque région." },
    { kw:['jeunesse','jeune','etudiant','étudiant','lycéen','université'], a:"La <strong>Section Jeunesse ARM</strong> forme la nouvelle génération de leaders maliens. Programmes : formation politique, accompagnement à l'emploi, leadership, formation numérique, clubs de débat, échanges avec la diaspora." },
    { kw:['femme','féminin','feminin','genre','dame','mère','mere'], a:"La <strong>Section Femmes ARM</strong> œuvre pour l'autonomisation des femmes maliennes. Programmes : défense des droits, soutien aux femmes agricultrices, microfinance, santé maternelle, leadership politique, formation professionnelle." },
    { kw:['valeur','devise','principe','éthique','ethique','fraternit','liberté','liberte','égalité','egalite'], a:"La devise officielle de l'ARM est : <strong>Fraternité · Liberté · Égalité</strong>. Nous sommes un mouvement <em>apolitique, indépendant et citoyen</em>, voué à un Mali uni, fraternel et prospère." },
    { kw:['merci','thanks','remerciement'], a:"Avec plaisir ! N'hésitez pas si vous avez d'autres questions. Ensemble pour un Mali uni, fraternel et prospère ! 🇲🇱✊" },
    { kw:['entrepreneur','entreprise','business','affaire','startup','création'], a:"L'<strong>Hub Entrepreneuriat ARM</strong> accompagne les entrepreneurs maliens : incubateur de projets, mise en réseau avec investisseurs et diaspora, formations business, promotion des produits locaux." },
    { kw:['sport','football','basket','athlét','jeu','compétition'], a:"L'ARM soutient le sport au Mali : tournoi football ARM Cup, ligue féminine basketball, athlétisme, arts martiaux, détection de jeunes talents, promotion du sport féminin." },
    { kw:['carte','numérique','numero','adhérent','identifiant','id'], a:"Lors de votre adhésion, vous recevez une <strong>carte numérique officielle</strong> avec un numéro d'adhérent unique (format ARM-2026-XXXXX), un QR code et vos informations personnelles. Téléchargeable et partageable." },
    { kw:['logo','identité','identite','charte','graphique','téléchargement','download'], a:"Tous les logos officiels ARM (SVG, PNG), la charte graphique, les drapeaux et templates sont disponibles dans la section « Archives » du site, en téléchargement libre." },
    { kw:['télé','tele','tv','vidéo','video','radio','podcast','direct','live','stream'], a:"<strong>ARM TV</strong> propose : vidéos officielles, diffusions live (YouTube/Facebook), radio web 24h/24, podcasts thématiques. Section « ARM TV » de ce site." },
    { kw:['média','medias','réseau','social','publication','poster'], a:"Le <strong>Réseau Social ARM</strong> permet aux militants de publier, commenter, partager des idées et créer des débats. Accessible dans la section « Réseau »." },
    { kw:['langue','français','francais','bambara','anglais','arabe','espagnol'], a:"Le site ARM est disponible en plusieurs langues : 🇫🇷 Français, 🇲🇱 Bambara, 🇬🇧 Anglais, 🇪🇸 Espagnol, 🇸🇦 Arabe. Sélectionnez votre langue en haut à droite." },
    { kw:['president','président','dirigeant','chef','leader'], a:"L'ARM est dirigée par un Bureau Exécutif. La composition complète et à jour est consultable dans la section « Bureau Exécutif » du site." },
  ];

  const DEFAULT_REPLY = "Je n'ai pas trouvé de réponse précise à cette question. Pour obtenir une réponse personnalisée, contactez l'ARM directement :<br>📧 <strong>contact@arm-mali.org</strong><br>📞 <strong>+223 76 30 48 69</strong><br>Vous pouvez aussi utiliser la section « Contact » du site.";

  /* ── STATE ───────────────────────────────────────────────── */
  let socialPosts = JSON.parse(localStorage.getItem('arm_new_social') || '[]');
  let aiMsgs = [{ role:'assistant', txt:"Bonjour ! Je suis <strong>MALI-IA</strong>, l'assistant officiel de l'ARM. Posez-moi vos questions sur le programme, les adhésions, les événements, les sections régionales et plus encore !" }];
  let radioPlaying = false;
  let radioTimer = null;

  /* ── HELPERS ─────────────────────────────────────────────── */
  function toast(m){ const t=document.createElement('div'); t.className='arm-toast'; t.textContent=m; document.body.appendChild(t); setTimeout(()=>t.remove(),3000); }
  function findAnswer(q){
    const lower = q.toLowerCase();
    for (const item of FAQ) {
      if (item.kw.some(k => lower.includes(k))) return item.a;
    }
    return DEFAULT_REPLY;
  }

  /* ── SECTION : CARTE MALI ────────────────────────────────── */
  function buildCarteMali(){
    return `
    <section id="carte-mali" class="arm-new">
      <div class="arm-wrap">
        <h2>🗺️ Carte Interactive du Mali — Sections ARM</h2>
        <div class="arm-grid2">
          <div class="arm-card">
            <div class="arm-map-cont">
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L55,40 L30,44 L8,60 L7,42 L10,28 Z" fill="${GD}0a"/>
                <path d="M8,60 L30,44 L55,40 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 Z" fill="${G}0d"/>
                <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 L8,60 L7,42 L10,28 Z" fill="none" stroke="${G}66" stroke-width=".8"/>
                <path d="M12,66 Q22,60 30,63 Q42,68 52,60 Q62,52 74,55" fill="none" stroke="#1e6fcc" stroke-width=".7" opacity=".5"/>
                ${CITIES.map(c=>`<g style="cursor:pointer" onclick="armSelectCity('${c.id}')">
                  <circle cx="${c.x}" cy="${c.y}" r="4.5" fill="${c.col}" opacity=".9"/>
                  <circle cx="${c.x}" cy="${c.y}" r="7" fill="${c.col}" opacity=".15"/>
                  <text x="${c.id==='bamako'?c.x-13:c.x+5}" y="${c.id==='bamako'?c.y-5:c.y+1.5}" font-size="3.8" fill="${TXT}" font-family="sans-serif" font-weight="700">${c.name}</text>
                </g>`).join('')}
              </svg>
            </div>
            <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px">
              ${CITIES.map(c=>`<button class="arm-city-btn" id="armcb-${c.id}" onclick="armSelectCity('${c.id}')">${c.name}</button>`).join('')}
            </div>
          </div>
          <div id="arm-city-info">
            <div class="arm-card arm-empty">
              <div class="arm-empty-ic">🗺️</div>
              <p>Cliquez sur une ville pour afficher les détails de la section ARM locale.</p>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : ARM TV ────────────────────────────────────── */
  function buildARMTV(){
    return `
    <section id="arm-tv" class="arm-new">
      <div class="arm-wrap">
        <h2>📺 ARM TV — Journal & Télévision Web</h2>
        <div class="arm-card" style="background:#1a0606;border-color:${RD}40;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div style="display:flex;gap:14px;align-items:center">
            <div class="arm-live">🔴 LIVE</div>
            <div>
              <div style="font-weight:600">ARM Live — Direct prochainement</div>
              <div style="font-size:13px;color:${MUT}">L'administrateur peut planifier des diffusions en direct</div>
            </div>
          </div>
          <button class="arm-btn arm-btn-rd">▶️ Rejoindre</button>
        </div>

        <div class="arm-tabs">
          <button class="arm-tab active" onclick="armTab('tv','videos',this)">🎬 Vidéos</button>
          <button class="arm-tab" onclick="armTab('tv','live',this)">🔴 Directs</button>
          <button class="arm-tab" onclick="armTab('tv','radio',this)">📻 Radio</button>
          <button class="arm-tab" onclick="armTab('tv','podcasts',this)">🎙️ Podcasts</button>
        </div>

        <div class="arm-pane active" id="arm-tv-videos">
          <div class="arm-empty">
            <div class="arm-empty-ic">🎬</div>
            <p>Aucune vidéo publiée pour le moment.</p>
            <p style="font-size:13px;margin-top:8px">L'administrateur ajoutera bientôt des vidéos officielles ARM.</p>
          </div>
        </div>

        <div class="arm-pane" id="arm-tv-live">
          <div class="arm-card">
            <div style="background:#000;border-radius:12px;height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;margin-bottom:18px">
              <div style="font-size:60px">📺</div>
              <div style="font-weight:700;font-size:18px;color:${TXT}">ARM TV — Streaming Live</div>
              <div style="color:${MUT};font-size:14px">YouTube Live · Facebook Live · RTMP</div>
            </div>
            <p>Streaming live HD/4K. L'administrateur peut connecter une source YouTube Live, Facebook Live ou un serveur RTMP dédié ARM.</p>
          </div>
        </div>

        <div class="arm-pane" id="arm-tv-radio">
          <div class="arm-card">
            <div style="text-align:center;padding:24px 16px">
              <div style="font-size:72px;margin-bottom:14px">📻</div>
              <h3>ARM Radio Web</h3>
              <p style="margin-bottom:22px">Radio citoyenne malienne. L'administrateur peut programmer les émissions et la grille.</p>
              <div style="background:${SURF};border-radius:16px;padding:22px;max-width:420px;margin:0 auto">
                <div style="font-weight:700;color:${TXT};font-size:16px">🎵 Diffusion en cours</div>
                <div style="color:${MUT};font-size:14px;margin-bottom:14px">Configuration par l'administrateur</div>
                <div class="arm-radio-bar"><div class="arm-radio-fill" id="arm-radio-fill"></div></div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:${MUT};margin-bottom:14px">
                  <span id="arm-radio-time">00:00</span><span>--:--</span>
                </div>
                <button class="arm-btn arm-btn-g" id="arm-radio-btn" style="width:100%" onclick="armToggleRadio()">▶️ Démarrer la lecture</button>
              </div>
            </div>
          </div>
        </div>

        <div class="arm-pane" id="arm-tv-podcasts">
          <div class="arm-empty">
            <div class="arm-empty-ic">🎙️</div>
            <p>Aucun podcast publié pour le moment.</p>
            <p style="font-size:13px;margin-top:8px">Les épisodes seront ajoutés par l'administrateur.</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : MALI-IA ───────────────────────────────────── */
  function buildIA(){
    return `
    <section id="mali-ia" class="arm-new">
      <div class="arm-wrap">
        <h2>🤖 MALI-IA — Assistant Officiel ARM</h2>
        <div class="arm-grid2">
          <div class="arm-card" style="display:flex;flex-direction:column;height:560px">
            <div style="display:flex;gap:12px;align-items:center;padding-bottom:14px;border-bottom:1px solid ${BRD};margin-bottom:16px">
              <div style="background:${G}26;border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🤖</div>
              <div>
                <div style="font-weight:700;color:${TXT}">MALI-IA</div>
                <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:${MUT}">
                  <div style="width:7px;height:7px;border-radius:50%;background:${G}"></div>
                  En ligne · Réponses instantanées
                </div>
              </div>
            </div>
            <div class="arm-chat-box" id="arm-chat-box"></div>
            <div style="display:flex;gap:10px">
              <input class="arm-inp" id="arm-chat-inp" placeholder="Posez votre question…" onkeydown="if(event.key==='Enter')armSendAI()" style="flex:1">
              <button class="arm-btn arm-btn-g" onclick="armSendAI()" style="padding:10px 16px;font-size:18px">➤</button>
            </div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h4>💡 Questions suggérées</h4>
              ${[
                "Comment adhérer à l'ARM ?",
                "Quel est le programme de l'ARM ?",
                "Où se trouvent les sections ARM ?",
                "Comment faire un don ?",
                "Quels sont les prochains événements ?",
                "Comment contacter l'ARM ?"
              ].map(q=>`<button class="arm-inp" style="text-align:left;cursor:pointer;margin-bottom:8px;font-size:13px" onclick="document.getElementById('arm-chat-inp').value='${q.replace(/'/g,"&#39;")}';armSendAI()">💬 ${q}</button>`).join('')}
            </div>
            <div class="arm-card" style="border-color:${G}66">
              <h4 style="color:${G}">🧠 Capacités de MALI-IA</h4>
              ${["Programme & politique ARM","Procédure d'adhésion","Sections régionales","Événements & agenda","Soutien & dons","Contacts & coordonnées"].map((c,i,a)=>
                `<div style="display:flex;gap:10px;padding:8px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''};font-size:14px;color:${TXT}"><span style="color:${G}">✓</span>${c}</div>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : RÉSEAU SOCIAL ─────────────────────────────── */
  function buildReseau(){
    return `
    <section id="reseau-social" class="arm-new">
      <div class="arm-wrap">
        <h2>💬 Réseau Social ARM — Espace Militants</h2>
        <div class="arm-grid2">
          <div>
            <div class="arm-card" style="margin-bottom:18px">
              <div style="display:flex;gap:12px;margin-bottom:12px">
                <div class="arm-post-av">👤</div>
                <textarea class="arm-inp" id="arm-new-post" placeholder="Partagez une idée, un appel à mobilisation, un message pour les militants ARM…"></textarea>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
                <input class="arm-inp" id="arm-post-author" placeholder="Votre nom (facultatif)" style="max-width:240px">
                <button class="arm-btn arm-btn-g" onclick="armPublishPost()">Publier</button>
              </div>
            </div>
            <div id="arm-feed"></div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h4>📌 À propos</h4>
              <p style="font-size:14px">Cet espace est ouvert aux militants ARM pour partager idées, mobilisations et débats. Les publications sont enregistrées localement et l'administrateur peut les modérer.</p>
            </div>
            <div class="arm-card">
              <h4>🔥 Thèmes suggérés</h4>
              ${['#MaliUni','#ARM2026','#JeunesseARM','#Mobilisation','#ProjetMali','#Fraternité'].map(t=>
                `<span class="arm-tag arm-tag-g" style="margin:4px;cursor:pointer" onclick="document.getElementById('arm-new-post').value+=' '+'${t}'">${t}</span>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : STATISTIQUES DONS ─────────────────────────── */
  function buildDons(){
    return `
    <section id="arm-stats-dons" class="arm-new">
      <div class="arm-wrap">
        <h2>📊 Statistiques des Dons (Tableau Public)</h2>
        <p style="margin-bottom:20px">Transparence financière du mouvement ARM. Les données sont alimentées par l'administrateur.</p>
        <div class="arm-grid4" style="margin-bottom:24px">
          ${[
            [GD,'💰','Voir admin','Total collecté'],
            [G,'👥','Voir admin','Donateurs'],
            [RD,'📊','Voir admin','Don moyen'],
            [G,'🧾','Voir admin','Reçus émis'],
          ].map(([c,ic,n,l])=>`<div class="arm-stat"><div style="font-size:32px">${ic}</div><div class="arm-stat-n" style="color:${c}">${n}</div><div class="arm-stat-l">${l}</div></div>`).join('')}
        </div>
        <div class="arm-card">
          <h3>📈 Évolution mensuelle</h3>
          <div style="position:relative;height:260px"><canvas id="arm-don-chart" role="img" aria-label="Évolution des dons"></canvas></div>
          <p style="font-size:13px;color:${MUT};margin-top:14px;text-align:center">Les statistiques détaillées et l'historique complet des dons sont gérés par l'administrateur dans le tableau de bord.</p>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : SECTIONS THÉMATIQUES ──────────────────────── */
  function buildSections(){
    return `
    <section id="arm-sections" class="arm-new">
      <div class="arm-wrap">
        <h2>⭐ Sections ARM — Jeunesse, Femmes & Communautés</h2>
        <div class="arm-tabs">
          <button class="arm-tab active" onclick="armTab('sec','jeunesse',this)">🎓 Jeunesse</button>
          <button class="arm-tab" onclick="armTab('sec','femmes',this)">👩 Femmes</button>
          <button class="arm-tab" onclick="armTab('sec','entreprise',this)">💼 Entrepreneuriat</button>
          <button class="arm-tab" onclick="armTab('sec','sport',this)">⚽ Sport</button>
        </div>

        <div class="arm-pane active" id="arm-sec-jeunesse">
          <div class="arm-sec-hero" style="background:${G}10;border:1px solid ${G}66">
            <div style="font-size:54px">🎓</div>
            <div>
              <h3 style="color:${G};margin:0 0 6px">Section Jeunesse ARM</h3>
              <p style="margin:0 0 10px">La jeunesse malienne au cœur du changement. Formation, engagement civique et leadership.</p>
              <span class="arm-tag arm-tag-g">15–35 ans</span>
            </div>
          </div>
          <div class="arm-grid3">
            ${[
              ['🏛️','Formation politique','Ateliers citoyenneté, démocratie et engagement'],
              ['💼','Emploi & Insertion','Accompagnement professionnel des jeunes maliens'],
              ['⭐','Leadership','Programme de développement du leadership jeune'],
              ['💻','Numérique','Formation outils numériques et innovation'],
              ['🗣️','Clubs débat','Espaces de discussion et formation politique'],
              ['🌍','Échanges diaspora','Connexion Mali–diaspora mondiale']
            ].map(([ic,t,d])=>`<div class="arm-card"><div style="font-size:30px;margin-bottom:8px">${ic}</div><h4>${t}</h4><p style="font-size:13px">${d}</p></div>`).join('')}
          </div>
        </div>

        <div class="arm-pane" id="arm-sec-femmes">
          <div class="arm-sec-hero" style="background:${RD}0a;border:1px solid ${RD}66">
            <div style="font-size:54px">👩🏾‍💼</div>
            <div>
              <h3 style="color:${RD};margin:0 0 6px">Section Femmes ARM</h3>
              <p style="margin:0 0 10px">La femme malienne, moteur du développement. Autonomisation, droits et leadership féminin.</p>
            </div>
          </div>
          <div class="arm-grid3">
            ${[
              ['⚖️','Droits des femmes','Sensibilisation et défense des droits fondamentaux'],
              ['🌾','Agriculture','Soutien aux femmes agricultrices maliennes'],
              ['💰','Microfinance','Accès au crédit et autonomie économique'],
              ['🏥','Santé maternelle','Programmes santé mère-enfant au Mali'],
              ['🗳️','Leadership politique','Femmes dans les instances de décision'],
              ['✂️','Formation pro','Couture, cuisine, artisanat, informatique']
            ].map(([ic,t,d])=>`<div class="arm-card"><div style="font-size:30px;margin-bottom:8px">${ic}</div><h4>${t}</h4><p style="font-size:13px">${d}</p></div>`).join('')}
          </div>
        </div>

        <div class="arm-pane" id="arm-sec-entreprise">
          <div class="arm-grid2">
            <div class="arm-card">
              <h3 style="color:${GD}">💼 Hub Entrepreneuriat ARM</h3>
              <p style="margin-bottom:18px">L'ARM accompagne les entrepreneurs maliens dans la création et le développement de leurs projets économiques.</p>
              ${[
                ['🚀','Incubateur de projets','Accompagnement 6 mois pour startups'],
                ['🤝','Réseau investisseurs','Connexion diaspora & investisseurs'],
                ['📚','Formation business','Comptabilité, marketing, management'],
                ['🛒','Marché local','Promotion des produits maliens']
              ].map(([ic,t,d],i,a)=>`<div style="display:flex;gap:14px;padding:11px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}"><span style="font-size:22px">${ic}</span><div><div style="font-weight:600;font-size:14px;color:${TXT}">${t}</div><div style="color:${MUT};font-size:13px">${d}</div></div></div>`).join('')}
            </div>
            <div class="arm-card">
              <h3 style="color:${GD}">📊 Suivi des projets</h3>
              <div style="position:relative;height:220px"><canvas id="arm-sec-chart" role="img" aria-label="Projets entrepreneuriaux"></canvas></div>
            </div>
          </div>
        </div>

        <div class="arm-pane" id="arm-sec-sport">
          <div class="arm-grid3">
            ${[
              ['⚽','Football ARM Cup','Tournoi inter-sections annuel'],
              ['🏀','Basketball','Ligue féminine ARM Bamako'],
              ['🏃','Athlétisme','Compétitions nationales'],
              ['🥋','Arts martiaux','Taekwondo & judo ARM'],
              ['🏅','Sport féminin','Promotion du sport pour les femmes'],
              ['⭐','Jeunes talents','Détection et formation des jeunes talents']
            ].map(([ic,t,d])=>`<div class="arm-card"><div style="font-size:38px;margin-bottom:10px">${ic}</div><h4>${t}</h4><p style="font-size:13px">${d}</p></div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── SECTION : ARCHIVES ──────────────────────────────────── */
  function buildArchives(){
    return `
    <section id="arm-archives" class="arm-new">
      <div class="arm-wrap">
        <h2>📁 Archives & Ressources ARM</h2>
        <div class="arm-grid2">
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h4>🎨 Kit Identité Visuelle</h4>
              <p style="margin-bottom:14px">Logos officiels et chartes graphiques disponibles en téléchargement libre.</p>
              ${[
                ['Logo ARM SVG','SVG',G],
                ['Logo ARM PNG fond blanc','PNG',G],
                ['Logo ARM PNG transparent','PNG',G],
                ['Charte graphique','PDF',RD],
                ['Drapeaux ARM officiels','ZIP',GD],
                ['Templates réseaux sociaux','ZIP',GD]
              ].map(([n,f,c],i,a)=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}">
                <span class="arm-tag" style="background:${c}26;color:${c};min-width:42px;text-align:center">${f}</span>
                <div style="flex:1;font-size:14px;font-weight:500;color:${TXT}">${n}</div>
                <a href="/logo.svg" class="arm-btn arm-btn-surf" style="padding:5px 12px;font-size:13px;text-decoration:none">⬇️</a>
              </div>`).join('')}
            </div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h4>📜 Documents officiels</h4>
              <p style="margin-bottom:14px">Documents officiels publiés par l'administration ARM.</p>
              <div class="arm-empty" style="padding:24px 16px">
                <div style="font-size:32px;margin-bottom:8px">📄</div>
                <p style="font-size:13px;margin:0">Les documents officiels seront ajoutés par l'administrateur.</p>
              </div>
            </div>
            <div class="arm-card">
              <h4>🎬 Archives vidéo</h4>
              <p style="margin-bottom:14px">Vidéos historiques et discours du mouvement ARM.</p>
              <div class="arm-empty" style="padding:24px 16px">
                <div style="font-size:32px;margin-bottom:8px">🎥</div>
                <p style="font-size:13px;margin:0">Les archives vidéo seront ajoutées par l'administrateur.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── INJECTION DANS LA PAGE ──────────────────────────────── */
  function injectAll(){
    const c = document.createElement('div');
    c.id = 'arm-new-container';
    c.innerHTML = buildCarteMali() + buildARMTV() + buildIA() + buildReseau() + buildDons() + buildSections() + buildArchives();
    document.body.appendChild(c);
  }

  /* ── INTERACTIONS ────────────────────────────────────────── */
  window.armSelectCity = function(id){
    const c = CITIES.find(x => x.id === id);
    if (!c) return;
    CITIES.forEach(cc => {
      const b = document.getElementById('armcb-'+cc.id);
      if (!b) return;
      const a = cc.id === id;
      b.style.borderColor = a ? cc.col : BRD;
      b.style.background = a ? cc.col + '26' : 'transparent';
      b.style.color = a ? cc.col : MUT;
      b.style.fontWeight = a ? '600' : '400';
    });
    const bureaux = Array.from({length:c.bureaux},(_,i)=>`<span class="arm-tag" style="background:${c.col}26;color:${c.col}">Commune ${i+1}</span>`).join(' ');
    document.getElementById('arm-city-info').innerHTML = `<div class="arm-card">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px">
        <div style="background:${c.col}26;border-radius:12px;padding:10px 18px">
          <div style="font-size:22px;font-weight:800;color:${c.col}">${c.name}</div>
        </div>
        <span class="arm-tag" style="background:${c.col}26;color:${c.col}">Section ARM</span>
      </div>
      <div style="padding:11px 0;border-bottom:1px solid ${BRD}">
        <div style="font-size:12px;color:${MUT}">Responsable régional</div>
        <div style="font-weight:600;color:${TXT};font-style:italic;opacity:.7">À nommer par l'administrateur</div>
      </div>
      <div style="padding:11px 0;border-bottom:1px solid ${BRD}">
        <div style="font-size:12px;color:${MUT}">Bureaux communaux</div>
        <div style="font-weight:600;color:${TXT}">${c.bureaux}</div>
      </div>
      <div style="margin-top:14px">
        <div style="font-size:12px;color:${MUT};margin-bottom:10px">Liste des bureaux</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${bureaux}</div>
      </div>
    </div>`;
  };

  window.armTab = function(grp, id, btn){
    const sel = grp === 'tv' ? '#arm-tv' : grp === 'sec' ? '#arm-sections' : '';
    if (!sel) return;
    document.querySelectorAll(sel + ' .arm-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll(sel + ' .arm-pane').forEach(p => p.classList.remove('active'));
    const prefix = grp === 'tv' ? 'arm-tv-' : 'arm-sec-';
    document.getElementById(prefix + id)?.classList.add('active');
    if (id === 'entreprise') setTimeout(drawSecChart, 100);
  };

  window.armToggleRadio = function(){
    radioPlaying = !radioPlaying;
    const b = document.getElementById('arm-radio-btn');
    if (!b) return;
    b.textContent = radioPlaying ? '⏸️ Pause' : '▶️ Démarrer la lecture';
    if (radioPlaying){
      let s = 0;
      radioTimer = setInterval(() => {
        s++;
        const t = document.getElementById('arm-radio-time'), f = document.getElementById('arm-radio-fill');
        if (t) t.textContent = String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
        if (f) f.style.width = Math.min(s/2400*100, 100) + '%';
      }, 1000);
    } else clearInterval(radioTimer);
  };

  /* ── CHATBOT MALI-IA (sans clé API) ──────────────────────── */
  function renderChat(){
    const box = document.getElementById('arm-chat-box');
    if (!box) return;
    box.innerHTML = aiMsgs.map(m => `
      <div class="arm-msg ${m.role === 'user' ? 'user' : ''}">
        <div class="arm-msg-av" style="background:${m.role === 'user' ? GD+'26' : G+'26'}">${m.role === 'user' ? '👤' : '🤖'}</div>
        <div class="arm-msg-txt">${m.txt}</div>
      </div>`).join('');
    box.scrollTop = box.scrollHeight;
  }

  window.armSendAI = function(){
    const inp = document.getElementById('arm-chat-inp');
    const q = inp.value.trim();
    if (!q) return;
    aiMsgs.push({ role:'user', txt:q });
    inp.value = '';
    renderChat();
    // Petit délai pour simuler la réflexion
    setTimeout(() => {
      aiMsgs.push({ role:'assistant', txt:findAnswer(q) });
      renderChat();
    }, 400);
  };

  /* ── RÉSEAU SOCIAL ───────────────────────────────────────── */
  function renderFeed(){
    const f = document.getElementById('arm-feed');
    if (!f) return;
    if (socialPosts.length === 0){
      f.innerHTML = `<div class="arm-card arm-empty">
        <div class="arm-empty-ic">💬</div>
        <p>Aucune publication pour le moment.</p>
        <p style="font-size:13px;margin-top:8px">Soyez le premier à partager une idée ou une mobilisation !</p>
      </div>`;
      return;
    }
    f.innerHTML = socialPosts.map(p => `
      <div class="arm-post">
        <div class="arm-post-hd">
          <div class="arm-post-av">${(p.author || 'A')[0].toUpperCase()}</div>
          <div>
            <div style="font-weight:600;font-size:15px;color:${TXT}">${p.author || 'Militant ARM'}</div>
            <div style="font-size:12px;color:${MUT}">🕐 ${p.time}</div>
          </div>
        </div>
        <p style="font-size:14px;line-height:1.65;color:${TXT};margin:0 0 4px">${p.content}</p>
        <div class="arm-post-actions">
          <button class="arm-post-btn${p.liked ? ' liked' : ''}" onclick="armLike(${p.id})">👍 ${p.likes}</button>
          <button class="arm-post-btn">💬 ${p.comments || 0}</button>
          <button class="arm-post-btn" onclick="armDeletePost(${p.id})">🗑️</button>
        </div>
      </div>`).join('');
  }

  window.armPublishPost = function(){
    const txt = document.getElementById('arm-new-post').value.trim();
    if (!txt) { toast('⚠️ Écrivez un message avant de publier'); return; }
    const author = document.getElementById('arm-post-author').value.trim() || 'Militant ARM';
    socialPosts.unshift({ id: Date.now(), author, content: txt, time: new Date().toLocaleString('fr-FR', {dateStyle:'short', timeStyle:'short'}), likes: 0, comments: 0, liked: false });
    localStorage.setItem('arm_new_social', JSON.stringify(socialPosts));
    document.getElementById('arm-new-post').value = '';
    document.getElementById('arm-post-author').value = '';
    renderFeed();
    toast('✓ Publication envoyée');
  };

  window.armLike = function(id){
    const p = socialPosts.find(x => x.id === id);
    if (!p) return;
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    localStorage.setItem('arm_new_social', JSON.stringify(socialPosts));
    renderFeed();
  };

  window.armDeletePost = function(id){
    if (!confirm('Supprimer cette publication ?')) return;
    socialPosts = socialPosts.filter(x => x.id !== id);
    localStorage.setItem('arm_new_social', JSON.stringify(socialPosts));
    renderFeed();
  };

  /* ── CHARTS ──────────────────────────────────────────────── */
  function drawDonChart(){
    const c = document.getElementById('arm-don-chart');
    if (!c || typeof Chart === 'undefined' || c._chart) return;
    c._chart = new Chart(c, {
      type:'line',
      data:{ labels:['Jan','Fév','Mar','Avr','Mai','Jun'], datasets:[{ label:'Évolution', data:[0,0,0,0,0,0], borderColor:G, backgroundColor:G+'33', fill:true, tension:0.4 }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ ticks:{ color:MUT } }, y:{ ticks:{ color:MUT } } } }
    });
  }
  function drawSecChart(){
    const c = document.getElementById('arm-sec-chart');
    if (!c || typeof Chart === 'undefined' || c._chart) return;
    c._chart = new Chart(c, {
      type:'bar',
      data:{ labels:['Bamako','Sikasso','Kayes','Gao'], datasets:[{ data:[0,0,0,0], backgroundColor:GD, borderRadius:4 }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ ticks:{ color:MUT } }, y:{ ticks:{ color:MUT } } } }
    });
  }

  /* ── INJECTION DES LIENS DE NAVIGATION ───────────────────── */
  function injectNavLinks(){
    const newItems = [
      ['#carte-mali','🗺️ Carte Mali'],
      ['#arm-tv','📺 ARM TV'],
      ['#mali-ia','🤖 MALI-IA'],
      ['#reseau-social','💬 Réseau'],
      ['#arm-sections','⭐ Sections'],
      ['#arm-archives','📁 Archives'],
    ];
    const navLists = document.querySelectorAll('nav ul, header ul, .menu ul, #menu ul, .nav-links');
    if (navLists.length > 0){
      const ul = navLists[0];
      newItems.forEach(([href, label]) => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${href}" class="arm-new-nav-link">${label}</a>`;
        ul.appendChild(li);
      });
    }
  }

  /* ── INIT ────────────────────────────────────────────────── */
  function init(){
    injectAll();
    injectNavLinks();
    renderChat();
    renderFeed();
    // Charts initialisés à la demande quand l'utilisateur scroll
    if (typeof IntersectionObserver !== 'undefined'){
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting){
            if (e.target.id === 'arm-stats-dons') drawDonChart();
            if (e.target.id === 'arm-sections') drawSecChart();
          }
        });
      }, { threshold: 0.2 });
      ['arm-stats-dons','arm-sections'].forEach(id => {
        const el = document.getElementById(id);
        if (el) obs.observe(el);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
