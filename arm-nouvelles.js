/* ============================================================
   ARM — Nouvelles Fonctionnalités v2.0
   Fichier autonome — ne modifie PAS les fonctions existantes
   Ajouter dans index.html avant </body> :
   <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
   <script src="arm-nouvelles.js"></script>
   ============================================================ */
(function () {
  'use strict';

  const G = '#14a44d', GD = '#e8a800', RD = '#ce1126';
  const BG = '#050c1a', CARD = '#0b1827', SURF = '#0f2035', BRD = '#1a2e46';
  const TXT = '#dde6f0', MUT = '#607a96';

  /* ── 1. STYLES ─────────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    .arm-new-section{background:${BG};padding:60px 20px;border-top:1px solid ${BRD}}
    .arm-new-section h2{color:${TXT};font-size:26px;font-weight:700;margin:0 0 24px}
    .arm-wrap{max-width:1200px;margin:0 auto}
    .arm-card{background:${CARD};border:1px solid ${BRD};border-radius:16px;padding:22px 24px}
    .arm-card:hover{border-color:${G};transition:border-color .2s}
    .arm-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
    .arm-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
    .arm-grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
    .arm-btn{border:none;border-radius:10px;padding:10px 22px;font-weight:700;cursor:pointer;font-size:14px;font-family:inherit;line-height:1.4;transition:opacity .2s}
    .arm-btn:hover{opacity:.85}
    .arm-btn-g{background:${G};color:#fff}
    .arm-btn-gd{background:${GD};color:#000}
    .arm-btn-rd{background:${RD};color:#fff}
    .arm-btn-out{background:transparent;color:${G};border:1px solid ${G}44}
    .arm-inp{background:${SURF};border:1px solid ${BRD};border-radius:10px;padding:10px 14px;color:${TXT};font-size:15px;width:100%;box-sizing:border-box;font-family:inherit;outline:none}
    .arm-inp:focus{border-color:${G}}
    .arm-tag{padding:3px 10px;border-radius:20px;font-size:12px;font-weight:700;display:inline-block}
    .arm-tag-g{background:${G}1a;color:${G}}
    .arm-tag-gd{background:${GD}1a;color:${GD}}
    .arm-tag-rd{background:${RD}1a;color:${RD}}
    .arm-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:22px;border-bottom:1px solid ${BRD};padding-bottom:12px}
    .arm-tab{padding:7px 16px;border-radius:8px;border:none;cursor:pointer;font-size:13px;background:transparent;color:${MUT};font-family:inherit;transition:all .2s}
    .arm-tab.active{background:${G}1f;color:${G};font-weight:600}
    .arm-pane{display:none}
    .arm-pane.active{display:block}
    .arm-sep{border:none;border-top:1px solid ${BRD};margin:12px 0}
    .arm-label{display:block;font-size:13px;color:${MUT};margin-bottom:6px}
    .arm-stat{background:${CARD};border:1px solid ${BRD};border-radius:14px;padding:18px 16px;text-align:center}
    .arm-stat-n{font-size:24px;font-weight:800;margin:6px 0 2px}
    .arm-stat-l{font-size:13px;color:${MUT}}
    .arm-chat-box{height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;margin-bottom:16px;padding-right:4px}
    .arm-msg{display:flex;gap:10px;align-items:flex-end}
    .arm-msg.user{flex-direction:row-reverse}
    .arm-msg-av{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
    .arm-msg-txt{max-width:74%;background:${SURF};border:1px solid ${BRD};border-radius:14px;padding:10px 14px;font-size:14px;line-height:1.6;color:${TXT}}
    .arm-msg.user .arm-msg-txt{background:${GD}15;border-color:${GD}25;border-radius:14px 14px 4px 14px}
    .arm-msg.bot .arm-msg-txt{border-radius:14px 14px 14px 4px}
    .arm-post{background:${CARD};border:1px solid ${BRD};border-radius:14px;padding:18px 20px;margin-bottom:14px}
    .arm-post-hd{display:flex;gap:12px;align-items:center;margin-bottom:12px}
    .arm-post-av{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;flex-shrink:0}
    .arm-post-actions{display:flex;gap:8px;padding-top:12px;border-top:1px solid ${BRD};margin-top:12px}
    .arm-post-btn{display:flex;gap:6px;align-items:center;background:${SURF};border:1px solid ${BRD};border-radius:8px;padding:6px 14px;cursor:pointer;color:${MUT};font-family:inherit;font-size:13px;transition:all .2s}
    .arm-post-btn:hover{color:${G};border-color:${G}40}
    .arm-post-btn.liked{background:${GD}1f;border-color:${GD}40;color:${GD}}
    .arm-map-cont{position:relative;width:100%;padding-top:80%;border-radius:12px;overflow:hidden;background:linear-gradient(175deg,#0e2a40,#0a1f30,#122b1a)}
    .arm-map-cont svg{position:absolute;top:0;left:0;width:100%;height:100%}
    .arm-city-btn{padding:5px 14px;border-radius:20px;border:1px solid ${BRD};background:transparent;color:${MUT};cursor:pointer;font-size:13px;font-family:inherit;transition:all .2s}
    .arm-city-btn.active{font-weight:600}
    .arm-tv-thumb{background:${SURF};border-radius:10px;height:110px;display:flex;align-items:center;justify-content:center;font-size:40px;margin-bottom:12px;position:relative;cursor:pointer}
    .arm-tv-dur{position:absolute;bottom:7px;right:7px;background:rgba(0,0,0,.75);border-radius:5px;padding:2px 7px;font-size:11px;color:#fff}
    .arm-radio-bar{background:${BRD};border-radius:8px;height:5px;margin-bottom:14px;overflow:hidden}
    .arm-radio-fill{background:linear-gradient(90deg,${G},${GD});height:5px;border-radius:8px;width:0%;transition:width .4s}
    .arm-live-badge{background:${RD};border-radius:6px;padding:4px 10px;font-size:12px;font-weight:700;color:#fff;animation:armPulse 1.5s infinite}
    @keyframes armPulse{0%,100%{opacity:1}50%{opacity:.55}}
    .arm-card-digital{background:linear-gradient(135deg,#071220,#0c1e30);border:2px solid ${G}40;border-radius:20px;padding:26px;position:relative;overflow:hidden}
    .arm-card-flag{position:absolute;right:0;top:0;bottom:0;width:7px;background:linear-gradient(to bottom,${G} 33.3%,${GD} 33.3%,${GD} 66.6%,${RD} 66.6%)}
    .arm-nav-new a{color:${TXT};text-decoration:none;padding:8px 14px;border-radius:8px;display:block;font-size:14px;transition:background .2s}
    .arm-nav-new a:hover{background:${G}15;color:${G}}
    table.arm-table{width:100%;border-collapse:collapse;font-size:14px}
    table.arm-table th{padding:10px 14px;text-align:left;font-size:12px;color:${MUT};border-bottom:1px solid ${BRD};font-weight:500}
    table.arm-table td{padding:12px 14px;border-bottom:1px solid ${BRD};color:${TXT}}
    .arm-section-hero{border-radius:14px;padding:22px 20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:20px}
    ::-webkit-scrollbar{width:5px;height:5px}
    ::-webkit-scrollbar-thumb{background:${BRD};border-radius:3px}
  `;
  document.head.appendChild(style);

  /* ── 2. DONNÉES ─────────────────────────────────────────── */
  const CITIES = [
    { id:'bamako', name:'Bamako', x:21, y:73, members:1240, head:'Lassine Diakité', events:8, bureaux:12, col:G },
    { id:'kangaba', name:'Kangaba', x:17, y:80, members:340, head:'Fatoumata Coulibaly', events:3, bureaux:4, col:GD },
    { id:'kayes', name:'Kayes', x:8, y:58, members:520, head:'Mamadou Traoré', events:4, bureaux:6, col:RD },
    { id:'sikasso', name:'Sikasso', x:32, y:84, members:680, head:'Ibrahim Sanogo', events:5, bureaux:8, col:G },
    { id:'gao', name:'Gao', x:75, y:50, members:290, head:'Almou Ag Abou', events:2, bureaux:3, col:GD },
    { id:'tombouctou', name:'Tombouctou', x:49, y:32, members:180, head:'Mohamed Cissé', events:2, bureaux:3, col:RD },
  ];

  const VIDEOS = [
    { t:'Discours du Président – AG nationale 2026', dur:'18:42', v:'2.4k', ic:'🎤' },
    { t:'ARM Sikasso : Mobilisation massive', dur:'12:15', v:'1.8k', ic:'📍' },
    { t:'Programme économique ARM : Analyse', dur:'34:07', v:'3.1k', ic:'📊' },
    { t:'Jeunesse ARM : Formation entrepreneuriat', dur:'22:33', v:'1.2k', ic:'🎓' },
    { t:'Section femmes : Agriculture Mali', dur:'15:48', v:'980', ic:'🌾' },
    { t:'Inauguration bureau communal – Gao', dur:'8:20', v:'750', ic:'🏛️' },
  ];

  const PODCASTS = [
    { t:'Mali 2030 : La vision ARM', dur:'52 min', ep:'Ep.12' },
    { t:'Jeunesse et démocratie au Mali', dur:'38 min', ep:'Ep.11' },
    { t:'La femme malienne au développement', dur:'45 min', ep:'Ep.10' },
    { t:'Décentralisation et sections régionales', dur:'41 min', ep:'Ep.9' },
  ];

  const DON_HIST = [
    { date:'15/05/2026', nom:'Amadou Traoré', montant:'25 000 FCFA', mode:'Orange Money', recu:'REC-2026-0847' },
    { date:'12/05/2026', nom:'Diaspora Paris', montant:'150 EUR', mode:'Visa', recu:'REC-2026-0846' },
    { date:'08/05/2026', nom:'Kadiatou Bah', montant:'10 000 FCFA', mode:'Moov Money', recu:'REC-2026-0845' },
    { date:'02/05/2026', nom:'Anonyme', montant:'50 000 FCFA', mode:'BMS', recu:'REC-2026-0844' },
  ];

  let socialPosts = JSON.parse(localStorage.getItem('arm_social') || 'null') || [
    { id:1, author:'Mariama Diallo', av:'M', avc:G, time:'2h', content:'Fiers de représenter l\'ARM à Sikasso ! La jeunesse malienne se lève pour un Mali meilleur. ✊🇲🇱', likes:47, comments:12, liked:false },
    { id:2, author:'Amadou Koné', av:'A', avc:GD, time:'5h', content:'Réunion du bureau exécutif ce weekend à Bamako. Tous les responsables régionaux invités. ⬇️', likes:89, comments:24, liked:false },
    { id:3, author:'Section Jeunesse ARM', av:'J', avc:RD, time:'1j', content:'Formation entrepreneuriat : 50 jeunes formés cette semaine à Bamako ! 💪🔥', likes:134, comments:41, liked:false },
  ];

  let aiKey = localStorage.getItem('arm_ai_key') || '';
  let aiMsgs = [{ role:'assistant', txt:'Bonjour ! Je suis MALI-IA, l\'assistant officiel de l\'ARM. Posez-moi vos questions sur le programme, les adhésions, les événements et plus encore !' }];
  let radioPlaying = false;
  let selectedCity = null;
  let currentSectTab = 'jeunesse';
  let currentTvTab = 'videos';
  let currentDonTab = 'chart';

  /* ── 3. HELPERS ─────────────────────────────────────────── */
  const h = (tag, attrs='', inner='') => `<${tag} ${attrs}>${inner}</${tag}>`;
  const card = (inner, cls='') => `<div class="arm-card ${cls}">${inner}</div>`;
  const tag = (t, cls) => `<span class="arm-tag arm-tag-${cls}">${t}</span>`;
  const btn = (t, cls, id='', extra='') => `<button class="arm-btn arm-btn-${cls}" id="${id}" ${extra}>${t}</button>`;
  const inp = (id, ph, type='text', val='') => `<input class="arm-inp" id="${id}" type="${type}" placeholder="${ph}" value="${val}">`;
  const lbl = (t) => `<label class="arm-label">${t}</label>`;

  /* ── 4. SECTIONS HTML ────────────────────────────────────── */

  function buildCarteMali() {
    const cityBtns = CITIES.map(c => `<button class="arm-city-btn" data-city="${c.id}" style="border-color:${BRD}">${c.name}</button>`).join('');
    const cityMarkers = CITIES.map(c => `
      <g class="arm-city-marker" data-city="${c.id}" style="cursor:pointer">
        <circle cx="${c.x}" cy="${c.y}" r="4.5" fill="${c.col}" opacity=".85"/>
        <circle cx="${c.x}" cy="${c.y}" r="7" fill="${c.col}" opacity=".12"/>
        <text x="${c.id==='bamako'?c.x-13:c.x+5}" y="${c.id==='bamako'?c.y-5:c.y+1.5}"
          font-size="3.8" fill="${TXT}" font-family="sans-serif" font-weight="700" opacity=".9">${c.name}</text>
      </g>`).join('');

    return `
    <section id="carte-mali" class="arm-new-section">
      <div class="arm-wrap">
        <h2>🗺️ Carte Interactive du Mali — Sections ARM</h2>
        <div class="arm-grid2">
          <div>
            ${card(`
              <div class="arm-map-cont">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L55,40 L30,44 L8,60 L7,42 L10,28 Z" fill="${GD}08"/>
                  <path d="M8,60 L30,44 L55,40 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 Z" fill="${G}0c"/>
                  <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 L8,60 L7,42 L10,28 Z" fill="none" stroke="${G}30" stroke-width=".8"/>
                  <path d="M12,66 Q22,60 30,63 Q42,68 52,60 Q62,52 74,55" fill="none" stroke="#1e6fcc" stroke-width=".7" opacity=".5"/>
                  ${cityMarkers}
                </svg>
              </div>
              <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px" id="city-btns">${cityBtns}</div>
            `)}
          </div>
          <div id="city-info-panel">
            ${card(`<div style="text-align:center;padding:48px 16px"><div style="font-size:48px;margin-bottom:12px">🗺️</div><p style="color:${MUT}">Cliquez sur une ville pour afficher les détails de la section ARM.</p></div>`)}
          </div>
        </div>
      </div>
    </section>`;
  }

  function buildARMTV() {
    const videoCards = VIDEOS.map(v => `
      <div class="arm-card" style="padding:16px;cursor:pointer">
        <div class="arm-tv-thumb">${v.ic}<div class="arm-tv-dur">${v.dur}</div></div>
        <div style="font-weight:600;font-size:14px;margin-bottom:4px;line-height:1.4">${v.t}</div>
        <div style="color:${MUT};font-size:13px">👁️ ${v.v} vues</div>
      </div>`).join('');

    const podCards = PODCASTS.map(p => `
      <div class="arm-card" style="display:flex;gap:16px;align-items:center;margin-bottom:12px">
        <div style="background:${G}1f;border-radius:12px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🎙️</div>
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <div style="font-weight:600;font-size:14px">${p.t}</div>
            <span class="arm-tag arm-tag-g">${p.ep}</span>
          </div>
          <div style="color:${MUT};font-size:12px;margin-top:3px">⏱️ ${p.dur}</div>
        </div>
        <button class="arm-btn arm-btn-g" style="padding:8px 16px;font-size:13px">▶</button>
      </div>`).join('');

    return `
    <section id="arm-tv" class="arm-new-section">
      <div class="arm-wrap">
        <h2>📺 ARM TV — Journal & Télévision Web</h2>
        <div class="arm-card" style="background:#1a0606;border-color:${RD}30;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div style="display:flex;gap:12px;align-items:center">
            <div class="arm-live-badge">🔴 LIVE</div>
            <div>
              <div style="font-weight:600">ARM Live — Actualités Maliennes en Direct</div>
              <div style="font-size:13px;color:${MUT}">1 247 spectateurs · Démarré il y a 2h</div>
            </div>
          </div>
          ${btn('▶️ Rejoindre le direct','rd')}
        </div>

        <div class="arm-tabs">
          <button class="arm-tab active" data-tv="videos">🎬 Vidéos</button>
          <button class="arm-tab" data-tv="live">🔴 Directs</button>
          <button class="arm-tab" data-tv="radio">📻 Radio Web</button>
          <button class="arm-tab" data-tv="podcasts">🎙️ Podcasts</button>
        </div>

        <div class="arm-pane active" id="tv-videos"><div class="arm-grid3">${videoCards}</div></div>

        <div class="arm-pane" id="tv-live">
          ${card(`<div style="background:#0a0a0a;border-radius:12px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;margin-bottom:18px">
            <div style="font-size:56px">📺</div>
            <div style="font-weight:700;font-size:18px;color:${TXT}">ARM TV – Streaming Live</div>
            <div style="color:${MUT};font-size:14px">YouTube Live · Facebook Live · RTMP</div>
            <div style="display:flex;gap:10px">${btn('🔴 Démarrer un live','rd')} ${btn('📅 Planifier','out')}</div>
          </div>
          <p style="color:${MUT};font-size:14px;line-height:1.6">Streaming live HD/4K via YouTube, Facebook ou serveur RTMP dédié ARM. Spectateurs illimités.</p>`)}
        </div>

        <div class="arm-pane" id="tv-radio">
          ${card(`<div style="text-align:center;padding:24px 16px">
            <div style="font-size:64px;margin-bottom:12px">📻</div>
            <h3 style="color:${TXT};font-size:20px;font-weight:700;margin:0 0 8px">ARM Radio Web</h3>
            <p style="color:${MUT};margin:0 0 24px;line-height:1.6">Radio citoyenne malienne 24h/24. Actualités, débats, musique malienne.</p>
            <div style="background:${SURF};border-radius:16px;padding:24px;max-width:400px;margin:0 auto">
              <div style="font-weight:700;margin-bottom:4px;font-size:16px;color:${TXT}">🎵 Journal de 20h ARM</div>
              <div style="color:${MUT};font-size:14px;margin-bottom:16px">En direct · Actualités nationales</div>
              <div class="arm-radio-bar"><div class="arm-radio-fill" id="radio-fill"></div></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:${MUT};margin-bottom:16px">
                <span id="radio-time">00:00</span><span>40:00</span>
              </div>
              ${btn('▶️ Écouter en direct','g','radio-btn','style="width:100%;padding:12px"')}
            </div>
          </div>`)}
        </div>

        <div class="arm-pane" id="tv-podcasts"><div>${podCards}</div></div>
      </div>
    </section>`;
  }

  function buildMaliIA() {
    return `
    <section id="mali-ia" class="arm-new-section">
      <div class="arm-wrap">
        <h2>🤖 MALI-IA — Assistant Officiel ARM</h2>
        <div class="arm-grid2">
          <div class="arm-card" style="display:flex;flex-direction:column;height:540px">
            <div style="display:flex;gap:12px;align-items:center;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid ${BRD}">
              <div style="background:${G}1f;border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🤖</div>
              <div>
                <div style="font-weight:700;color:${TXT}">MALI-IA</div>
                <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:${MUT}">
                  <div style="width:7px;height:7px;border-radius:50%;background:${G}"></div> En ligne · Propulsé par Claude AI
                </div>
              </div>
            </div>
            <div class="arm-chat-box" id="arm-chat-msgs"></div>
            <div style="display:flex;gap:10px">
              ${inp('arm-chat-inp','Posez votre question à MALI-IA…')}
              ${btn('➤','g','arm-chat-send','style="padding:10px 16px;font-size:18px;white-space:nowrap"')}
            </div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">💡 Questions suggérées</h3>
              ${['Quel est le programme économique de l\'ARM ?','Comment adhérer à l\'ARM ?','Où sont les bureaux ARM à Bamako ?','Quels sont les prochains événements ?','Projets pour la jeunesse malienne ?','Comment faire un don à l\'ARM ?'].map(q =>
                `<button class="arm-inp" style="text-align:left;cursor:pointer;margin-bottom:8px;color:${TXT};font-size:13px" onclick="document.getElementById('arm-chat-inp').value='${q.replace(/'/g,"&#39;")}'">💬 ${q}</button>`
              ).join('')}
            </div>
            <div class="arm-card" style="border-color:${G}40">
              <h3 style="color:${G};font-size:16px;font-weight:700;margin:0 0 12px">🧠 Capacités MALI-IA</h3>
              ${['Programme & politique ARM','Informations adhésion','Sections régionales','Événements & agenda','Questions citoyennes Mali','Disponible en bambara sur demande'].map((c,i,a) =>
                `<div style="display:flex;gap:10px;padding:8px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}"><span style="color:${G}">✓</span><span style="font-size:14px;color:${TXT}">${c}</span></div>`
              ).join('')}
            </div>
          </div>
        </div>
        <div style="margin-top:16px;padding:14px;background:${SURF};border-radius:10px;font-size:13px;color:${MUT}">
          ⚙️ Clé API non configurée — 
          ${inp('arm-api-key-inp','Entrez votre clé API Anthropic (sk-ant-...)','text',aiKey)}
          <button class="arm-btn arm-btn-g" id="arm-api-save" style="margin-top:8px;padding:8px 18px">💾 Enregistrer la clé API</button>
        </div>
      </div>
    </section>`;
  }

  function buildReseau() {
    const feed = socialPosts.map(p => `
      <div class="arm-post" id="post-${p.id}">
        <div class="arm-post-hd">
          <div class="arm-post-av" style="background:${p.avc}1f;color:${p.avc}">${p.av}</div>
          <div>
            <div style="font-weight:600;font-size:15px;color:${TXT}">${p.author}</div>
            <div style="font-size:12px;color:${MUT}">🕐 ${p.time}</div>
          </div>
        </div>
        <p style="font-size:14px;line-height:1.65;color:${TXT};margin:0 0 4px">${p.content}</p>
        <div class="arm-post-actions">
          <button class="arm-post-btn${p.liked?' liked':''}" data-like="${p.id}">👍 <span id="likes-${p.id}">${p.likes}</span></button>
          <button class="arm-post-btn">💬 ${p.comments}</button>
          <button class="arm-post-btn">🔗 Partager</button>
        </div>
      </div>`).join('');

    return `
    <section id="reseau-social" class="arm-new-section">
      <div class="arm-wrap">
        <h2>💬 Réseau Social ARM — Espace Militants</h2>
        <div class="arm-grid2">
          <div>
            <div class="arm-card" style="margin-bottom:18px">
              <div style="display:flex;gap:12px;margin-bottom:12px">
                <div style="width:40px;height:40px;border-radius:50%;background:${G}1f;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">👤</div>
                <textarea id="new-post-txt" class="arm-inp" style="min-height:80px;resize:none" placeholder="Partagez une idée, un appel à mobilisation…"></textarea>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center">
                <div style="display:flex;gap:8px">
                  ${['📷','🎬','📅','🗳️'].map(ic => `<button class="arm-btn" style="background:${SURF};border:1px solid ${BRD};color:${TXT};padding:7px 12px;font-size:15px">${ic}</button>`).join('')}
                </div>
                ${btn('Publier','g','btn-new-post')}
              </div>
            </div>
            <div id="social-feed">${feed}</div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">🔥 Tendances</h3>
              ${['#MaliUni','#ARM2026','#JeunesseARM','#BamakoVille','#ProjetMali'].map((t,i) =>
                `<div style="display:flex;justify-content:space-between;padding:8px 0;${i<4?'border-bottom:1px solid '+BRD:''}">
                  <span style="color:${G};font-weight:600;font-size:14px">${t}</span>
                  <span style="color:${MUT};font-size:14px">${[487,312,256,198,143][i]} posts</span>
                </div>`
              ).join('')}
            </div>
            <div class="arm-card">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">👥 Militants actifs</h3>
              ${[['Mariama Diallo','Bamako','M',G],['Amadou Koné','Sikasso','A',GD],['Fatoumata Sy','Kayes','F',RD],['Boubacar Traoré','Gao','B',G]].map(([n,r,av,c],i) =>
                `<div style="display:flex;gap:12px;align-items:center;padding:9px 0;${i<3?'border-bottom:1px solid '+BRD:''}">
                  <div style="width:34px;height:34px;border-radius:50%;background:${c}1f;display:flex;align-items:center;justify-content:center;font-weight:700;color:${c};font-size:13px">${av}</div>
                  <div style="flex:1"><div style="font-weight:600;font-size:14px;color:${TXT}">${n}</div><div style="color:${MUT};font-size:12px">📍 ${r}</div></div>
                  <button class="arm-btn" style="background:${SURF};border:1px solid ${BRD};color:${MUT};padding:4px 12px;font-size:12px">Suivre</button>
                </div>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function buildDons() {
    const hist = DON_HIST.map(d =>
      `<tr><td>${d.date}</td><td>${d.nom}</td><td style="color:${GD};font-weight:700">${d.montant}</td><td>${d.mode}</td><td style="color:${G};font-size:12px">${d.recu}</td></tr>`
    ).join('');

    return `
    <section id="arm-dons-stats" class="arm-new-section">
      <div class="arm-wrap">
        <h2>💛 Statistiques & Historique des Dons</h2>
        <div class="arm-grid4" style="margin-bottom:24px">
          ${[[GD,'💰','2 625 000 FCFA','Total collecté'],[G,'👥','347','Donateurs'],[RD,'📊','7 567 FCFA','Don moyen']].map(([c,ic,n,l]) =>
            `<div class="arm-stat"><div style="font-size:32px">${ic}</div><div class="arm-stat-n" style="color:${c}">${n}</div><div class="arm-stat-l">${l}</div></div>`
          ).join('')}
        </div>
        <div class="arm-tabs">
          <button class="arm-tab active" data-don="chart">📈 Évolution</button>
          <button class="arm-tab" data-don="pie">🥧 Répartition</button>
          <button class="arm-tab" data-don="history">📋 Historique</button>
          <button class="arm-tab" data-don="receipt">🧾 Reçus</button>
        </div>

        <div class="arm-pane active" id="don-chart">
          ${card(`<h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 16px">📈 Évolution des dons (6 derniers mois)</h3>
            <div style="position:relative;height:260px"><canvas id="don-chart-canvas" role="img" aria-label="Évolution des dons 2026">Dons Jan-Jun 2026</canvas></div>`)}
        </div>

        <div class="arm-pane" id="don-pie">
          ${card(`<h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 16px">🥧 Répartition par mode de paiement</h3>
            <div style="display:flex;align-items:center;justify-content:center;gap:32px;flex-wrap:wrap">
              <div style="position:relative;height:220px;width:220px"><canvas id="don-pie-canvas" role="img" aria-label="Répartition par mode de paiement">Répartition dons</canvas></div>
              <div id="don-pie-legend"></div>
            </div>`)}
        </div>

        <div class="arm-pane" id="don-history">
          ${card(`<h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 16px">📋 Historique des dons</h3>
            <div style="overflow-x:auto">
              <table class="arm-table"><thead><tr>${['Date','Donateur','Montant','Mode','N° Reçu'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${hist}</tbody></table>
            </div>`)}
        </div>

        <div class="arm-pane" id="don-receipt">
          <div class="arm-grid2">
            ${card(`<h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 16px">🧾 Aperçu reçu officiel</h3>
              <div style="background:#fff;color:#111;border-radius:12px;padding:22px">
                <div style="display:flex;justify-content:space-between;border-bottom:2px solid ${G};padding-bottom:12px;margin-bottom:14px">
                  <div><div style="font-weight:800;font-size:17px;color:${G}">ARM — Mali</div><div style="font-size:12px;color:#555">Alliance pour le Rassemblement Malien</div></div>
                  <div style="text-align:right"><div style="font-weight:700">REÇU OFFICIEL</div><div style="font-size:12px;color:#777">REC-2026-0847</div></div>
                </div>
                ${[['Donateur','Amadou Traoré'],['Montant','25 000 FCFA'],['Mode','Orange Money'],['Date','15/05/2026'],['Objet','Soutien au mouvement ARM']].map(([k,v]) =>
                  `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;font-size:14px"><span style="color:#666">${k}</span><span style="font-weight:600">${v}</span></div>`
                ).join('')}
                <div style="text-align:center;margin-top:14px;font-size:11px;color:#aaa">ARM · Bamako · contact@arm-mali.org</div>
              </div>
              <div style="display:flex;gap:10px;margin-top:14px">
                ${btn('⬇️ PDF','g')} ${btn('📧 Envoyer','out')}
              </div>`)}
            ${card(`<h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 16px">📤 Faire un don</h3>
              ${['Devise','select'].join(' ')}
              <div style="margin-bottom:14px">${lbl('Devise')}
                <select class="arm-inp" style="cursor:pointer"><option>FCFA</option><option>EUR</option><option>USD</option><option>MAD</option></select>
              </div>
              <div style="margin-bottom:14px">${lbl('Montant')}${inp('don-montant','Ex: 10000','number')}</div>
              <div style="margin-bottom:18px">${lbl('Mode')}
                <select class="arm-inp" style="cursor:pointer"><option>Orange Money</option><option>Moov Money</option><option>Visa/MC</option><option>BMS</option></select>
              </div>
              ${btn('🔒 Procéder au paiement','gd','','style="width:100%"')}`)}
          </div>
        </div>
      </div>
    </section>`;
  }

  function buildSections() {
    const sects = {
      jeunesse: `
        <div class="arm-section-hero" style="background:${G}0c;border:1px solid ${G}40">
          <div style="font-size:52px">🎓</div>
          <div><h3 style="color:${G};font-size:19px;font-weight:700;margin:0 0 6px">Section Jeunesse ARM</h3>
            <p style="color:${MUT};margin:0 0 10px;line-height:1.6">La jeunesse malienne au cœur du changement. Formation, engagement civique et leadership.</p>
            <span class="arm-tag arm-tag-g">1 200 jeunes</span> <span class="arm-tag arm-tag-gd">15–35 ans</span>
          </div>
        </div>
        <div class="arm-grid3">${[['🏛️','Formation politique','Citoyenneté & démocratie','8 formations'],['💼','Emploi & Insertion','Accompagnement professionnel','340 accompagnés'],['⭐','Leadership','Développement du leadership','120 leaders'],['💻','Numérique','Outils numériques & innovation','200 formés'],['🗣️','Clubs débat','Discussion & formation politique','12 clubs'],['🌍','Échanges diaspora','Connexion Mali–diaspora','5 pays']].map(([ic,t,d,n])=>
          `<div class="arm-card"><div style="font-size:30px;margin-bottom:10px">${ic}</div><div style="font-weight:600;margin-bottom:4px;color:${TXT}">${t}</div><div style="color:${MUT};font-size:13px;margin-bottom:10px">${d}</div><span class="arm-tag arm-tag-g">${n}</span></div>`
        ).join('')}</div>`,
      femmes: `
        <div class="arm-section-hero" style="background:${RD}0a;border:1px solid ${RD}40">
          <div style="font-size:52px">👩🏾‍💼</div>
          <div><h3 style="color:${RD};font-size:19px;font-weight:700;margin:0 0 6px">Section Femmes ARM</h3>
            <p style="color:${MUT};margin:0 0 10px;line-height:1.6">La femme malienne, moteur du développement. Autonomisation, droits et leadership féminin.</p>
            <span class="arm-tag arm-tag-rd">850 femmes actives</span>
          </div>
        </div>
        <div class="arm-grid3">${[['⚖️','Droits des femmes','Sensibilisation & défense des droits'],['🌾','Agriculture','Soutien aux femmes agricultrices'],['💰','Microfinance','Accès au crédit & autonomie'],['🏥','Santé maternelle','Programmes santé mère-enfant'],['🗳️','Leadership politique','Femmes dans les instances ARM'],['✂️','Formation pro','Couture, artisanat, informatique']].map(([ic,t,d])=>
          `<div class="arm-card"><div style="font-size:30px;margin-bottom:10px">${ic}</div><div style="font-weight:600;margin-bottom:4px;color:${TXT}">${t}</div><div style="color:${MUT};font-size:13px">${d}</div></div>`
        ).join('')}</div>`,
      entreprise: `
        <div class="arm-grid2">
          <div class="arm-card">
            <h3 style="color:${GD};font-size:18px;font-weight:700;margin:0 0 14px">💼 Hub Entrepreneuriat ARM</h3>
            <p style="color:${MUT};margin-bottom:18px;line-height:1.6;font-size:14px">L'ARM accompagne les entrepreneurs maliens dans la création et le développement de leurs projets.</p>
            ${[['🚀','Incubateur','Accompagnement 6 mois pour startups'],['🤝','Réseau investisseurs','Connexion diaspora & investisseurs'],['📚','Formation business','Compta, marketing, management'],['🛒','Marché local','Promotion des produits maliens']].map(([ic,t,d],i,a)=>
              `<div style="display:flex;gap:14px;padding:12px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}"><span style="font-size:22px">${ic}</span><div><div style="font-weight:600;font-size:14px;color:${TXT}">${t}</div><div style="color:${MUT};font-size:13px">${d}</div></div></div>`
            ).join('')}
          </div>
          <div class="arm-card">
            <h3 style="color:${GD};font-size:18px;font-weight:700;margin:0 0 14px">📊 Projets par région</h3>
            <div style="position:relative;height:200px"><canvas id="sect-bar-canvas" role="img" aria-label="Projets par région">Projets ARM par région</canvas></div>
          </div>
        </div>`,
      sport: `<div class="arm-grid3">${[['⚽','ARM Cup Football','Tournoi inter-sections','12 équipes'],['🏀','Basketball','Ligue féminine Bamako','6 équipes'],['🏃','Athlétisme','Compétitions nationales','80 athlètes'],['🥋','Arts martiaux','Taekwondo & judo ARM','4 clubs'],['🏅','Sport féminin','Promotion sport femmes','200 sportives'],['⭐','Jeunes talents','Détection & formation','5 académies']].map(([ic,t,d,n])=>
          `<div class="arm-card"><div style="font-size:38px;margin-bottom:10px">${ic}</div><div style="font-weight:600;margin-bottom:4px;color:${TXT}">${t}</div><div style="color:${MUT};font-size:13px;margin-bottom:10px">${d}</div><span class="arm-tag arm-tag-g">${n}</span></div>`
        ).join('')}</div>`,
    };

    return `
    <section id="sections-arm" class="arm-new-section">
      <div class="arm-wrap">
        <h2>👥 Sections ARM — Jeunesse, Femmes & Communautés</h2>
        <div class="arm-tabs">
          <button class="arm-tab active" data-sect="jeunesse">🎓 Jeunesse</button>
          <button class="arm-tab" data-sect="femmes">👩 Femmes</button>
          <button class="arm-tab" data-sect="entreprise">💼 Entrepreneuriat</button>
          <button class="arm-tab" data-sect="sport">⚽ Sport</button>
        </div>
        ${Object.entries(sects).map(([k,v])=>`<div class="arm-pane${k==='jeunesse'?' active':''}" id="sect-${k}">${v}</div>`).join('')}
      </div>
    </section>`;
  }

  function buildArchives() {
    const docs = [['Logo ARM SVG','SVG','12 Ko',G],['Logo ARM PNG blanc','PNG','48 Ko',G],['Logo PNG transparent','PNG','38 Ko',G],['Charte graphique','PDF','2.4 Mo',RD],['Drapeaux ARM officiels','ZIP','5.1 Mo',GD],['Templates réseaux sociaux','ZIP','8.7 Mo',GD]];
    const pdfs = [['Programme officiel ARM 2026','Janv. 2026'],['Statuts et règlement intérieur','2024'],['Rapport moral 2025','Déc. 2025'],['Rapport financier 2025','Déc. 2025'],['Manifeste fondateur ARM','2020']];
    const vids = [['Congrès fondateur ARM — 2020','4 vidéos'],['Assemblée générale 2024','7 vidéos'],['Tournée nationale 2025','12 vidéos'],['Discours officiels','28 vidéos']];

    return `
    <section id="archives-arm" class="arm-new-section">
      <div class="arm-wrap">
        <h2>📁 Archives & Ressources ARM</h2>
        <div class="arm-grid2">
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">🎨 Kit Identité Visuelle</h3>
              ${docs.map(([n,f,s,c],i,a)=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}">
                <span class="arm-tag" style="background:${c}1a;color:${c};min-width:38px;text-align:center">${f}</span>
                <div style="flex:1"><div style="font-size:14px;font-weight:500;color:${TXT}">${n}</div><div style="font-size:12px;color:${MUT}">${s}</div></div>
                <button class="arm-btn" style="background:${SURF};border:1px solid ${BRD};color:${MUT};padding:5px 12px;font-size:13px">⬇️</button>
              </div>`).join('')}
            </div>
            <div class="arm-card">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">📸 Galerie Photos</h3>
              <div class="arm-grid3">${[['🏛️','Bamako 2026'],['🎓','Jeunesse ARM'],['👩🏾','Section Femmes'],['🗺️','Tournée Mali'],['📅','Événements'],['🎤','Discours']].map(([ic,l])=>`<div style="background:${SURF};border-radius:10px;height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer"><div style="font-size:26px">${ic}</div><div style="font-size:11px;color:${MUT}">${l}</div></div>`).join('')}</div>
            </div>
          </div>
          <div>
            <div class="arm-card" style="margin-bottom:16px">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">📜 Documents officiels</h3>
              ${pdfs.map(([n,d],i,a)=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}">
                <span class="arm-tag arm-tag-rd" style="min-width:38px;text-align:center">PDF</span>
                <div style="flex:1"><div style="font-size:14px;font-weight:500;color:${TXT}">${n}</div><div style="font-size:12px;color:${MUT}">${d}</div></div>
                <button class="arm-btn" style="background:${SURF};border:1px solid ${BRD};color:${MUT};padding:5px 12px;font-size:13px">⬇️</button>
              </div>`).join('')}
            </div>
            <div class="arm-card">
              <h3 style="color:${TXT};font-size:17px;font-weight:700;margin:0 0 14px">🎬 Archives vidéo</h3>
              ${vids.map(([n,c],i,a)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}">
                <div><div style="font-size:14px;font-weight:500;color:${TXT}">🎬 ${n}</div><div style="font-size:12px;color:${MUT}">${c}</div></div>
                <button class="arm-btn arm-btn-out" style="padding:5px 14px;font-size:13px">Voir →</button>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ── 5. INJECTION DANS LA PAGE ───────────────────────────── */
  function injectSections() {
    const container = document.createElement('div');
    container.id = 'arm-nouvelles-container';
    container.innerHTML = buildCarteMali() + buildARMTV() + buildMaliIA() + buildReseau() + buildDons() + buildSections() + buildArchives();
    document.body.appendChild(container);
  }

  function injectNavItems() {
    const newItems = [
      ['#carte-mali','🗺️ Carte Mali'],
      ['#arm-tv','📺 ARM TV'],
      ['#mali-ia','🤖 MALI-IA'],
      ['#reseau-social','💬 Réseau'],
      ['#arm-dons-stats','📊 Stats Dons'],
      ['#sections-arm','👥 Sections'],
      ['#archives-arm','📁 Archives'],
    ];
    const nav = document.querySelector('nav') || document.querySelector('#menu') || document.querySelector('.nav') || document.querySelector('header');
    if (nav) {
      const ul = nav.querySelector('ul');
      if (ul) {
        newItems.forEach(([href, label]) => {
          const li = document.createElement('li');
          li.innerHTML = `<a href="${href}" style="color:${TXT};text-decoration:none;padding:6px 12px;border-radius:8px;font-size:14px;display:block;white-space:nowrap" onmouseover="this.style.color='${G}'" onmouseout="this.style.color='${TXT}'">${label}</a>`;
          ul.appendChild(li);
        });
      }
    }
  }

  /* ── 6. CARTE MALI — INTERACTIONS ────────────────────────── */
  function initCarteMali() {
    const panel = document.getElementById('city-info-panel');
    if (!panel) return;

    function showCity(cityId) {
      const c = CITIES.find(x => x.id === cityId);
      if (!c) return;
      selectedCity = cityId;

      document.querySelectorAll('.arm-city-btn, .arm-city-marker').forEach(el => {
        const isActive = el.dataset.city === cityId;
        if (el.classList.contains('arm-city-btn')) {
          el.style.borderColor = isActive ? c.col : BRD;
          el.style.background = isActive ? c.col + '1f' : 'transparent';
          el.style.color = isActive ? c.col : MUT;
          el.style.fontWeight = isActive ? '600' : '400';
        }
      });

      const bureaux = Array.from({length: c.bureaux}, (_,i) => `<span class="arm-tag" style="background:${c.col}1a;color:${c.col}">Commune ${i+1}</span>`).join(' ');
      panel.innerHTML = `<div class="arm-card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
          <div style="background:${c.col}1f;border-radius:12px;padding:10px 18px">
            <div style="font-size:22px;font-weight:800;color:${c.col}">${c.name}</div>
          </div>
          <span class="arm-tag" style="background:${c.col}1a;color:${c.col}">Section ARM</span>
        </div>
        ${[['👤','Responsable régional',c.head],['👥','Membres inscrits',c.members.toLocaleString('fr-FR')],['🏛️','Bureaux communaux',c.bureaux],['📅','Événements 2026',c.events]].map(([ic,l,v],i,a)=>
          `<div style="display:flex;gap:14px;padding:11px 0;${i<a.length-1?'border-bottom:1px solid '+BRD:''}">
            <span style="font-size:22px">${ic}</span>
            <div><div style="font-size:12px;color:${MUT}">${l}</div><div style="font-weight:600;color:${TXT}">${v}</div></div>
          </div>`
        ).join('')}
        <div style="margin-top:16px">
          <div style="font-size:12px;color:${MUT};margin-bottom:10px">Bureaux communaux actifs</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">${bureaux}</div>
        </div>
      </div>`;
    }

    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-city]');
      if (btn) showCity(btn.dataset.city);
    });
  }

  /* ── 7. ARM TV — TABS ────────────────────────────────────── */
  function initTV() {
    document.addEventListener('click', e => {
      const tab = e.target.closest('[data-tv]');
      if (!tab) return;
      const id = tab.dataset.tv;
      document.querySelectorAll('[data-tv]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('#arm-tv .arm-pane').forEach(p => p.classList.remove('active'));
      const pane = document.getElementById('tv-' + id);
      if (pane) pane.classList.add('active');
    });

    const radioBtn = document.getElementById('radio-btn');
    const radioFill = document.getElementById('radio-fill');
    const radioTime = document.getElementById('radio-time');
    if (!radioBtn) return;
    let timer = null, secs = 0;
    radioBtn.addEventListener('click', () => {
      radioPlaying = !radioPlaying;
      radioBtn.textContent = radioPlaying ? '⏸️ Pause' : '▶️ Écouter en direct';
      if (radioPlaying) {
        timer = setInterval(() => {
          secs++;
          const m = String(Math.floor(secs/60)).padStart(2,'0');
          const s = String(secs%60).padStart(2,'0');
          if (radioTime) radioTime.textContent = m + ':' + s;
          if (radioFill) radioFill.style.width = Math.min((secs/2400)*100, 100) + '%';
        }, 1000);
      } else { clearInterval(timer); }
    });
  }

  /* ── 8. MALI-IA — CHATBOT ────────────────────────────────── */
  function initAI() {
    const msgsDiv = document.getElementById('arm-chat-msgs');
    const inp = document.getElementById('arm-chat-inp');
    const sendBtn = document.getElementById('arm-chat-send');
    const apiInp = document.getElementById('arm-api-key-inp');
    const apiSave = document.getElementById('arm-api-save');
    if (!msgsDiv || !inp || !sendBtn) return;

    function renderMsgs() {
      msgsDiv.innerHTML = aiMsgs.map(m => `
        <div class="arm-msg ${m.role === 'user' ? 'user' : 'bot'}">
          <div class="arm-msg-av" style="background:${m.role==='user'?GD:G}1f">${m.role==='user'?'👤':'🤖'}</div>
          <div class="arm-msg-txt">${m.txt.replace(/\n/g,'<br>')}</div>
        </div>`).join('');
      msgsDiv.scrollTop = msgsDiv.scrollHeight;
    }
    renderMsgs();

    if (apiSave && apiInp) {
      apiSave.addEventListener('click', () => {
        aiKey = apiInp.value.trim();
        localStorage.setItem('arm_ai_key', aiKey);
        apiSave.textContent = '✓ Clé enregistrée !';
        setTimeout(() => { apiSave.textContent = '💾 Enregistrer la clé API'; }, 2000);
      });
    }

    async function send() {
      const txt = inp.value.trim();
      if (!txt) return;
      aiMsgs.push({ role:'user', txt });
      inp.value = '';
      renderMsgs();
      sendBtn.disabled = true;
      sendBtn.textContent = '⏳';
      aiMsgs.push({ role:'assistant', txt:'...' });
      renderMsgs();

      if (!aiKey) {
        aiMsgs[aiMsgs.length-1].txt = '⚠️ Clé API non configurée. Entrez votre clé Anthropic ci-dessous pour activer MALI-IA.';
        renderMsgs();
        sendBtn.disabled = false;
        sendBtn.textContent = '➤';
        return;
      }

      try {
        const r = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-api-key': aiKey, 'anthropic-version': '2023-06-01' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514', max_tokens: 1000,
            system: 'Tu es MALI-IA, l\'assistant officiel de l\'ARM (Alliance pour le Rassemblement Malien), mouvement citoyen malien apolitique. Aide les citoyens sur : le programme ARM, les adhésions, les sections régionales (Bamako, Kangaba, Kayes, Sikasso, Gao, Tombouctou), événements, dons. Valeurs : Fraternité, Liberté, Égalité. Réponds en français, sois chaleureux et concis.',
            messages: aiMsgs.slice(0,-1).filter(m=>m.txt!=='...').map(m=>({ role: m.role==='assistant'?'assistant':'user', content: m.txt }))
          })
        });
        const d = await r.json();
        aiMsgs[aiMsgs.length-1].txt = d.content?.[0]?.text || 'Désolé, erreur technique.';
      } catch {
        aiMsgs[aiMsgs.length-1].txt = 'Connexion impossible. Vérifiez votre clé API et votre connexion.';
      }
      renderMsgs();
      sendBtn.disabled = false;
      sendBtn.textContent = '➤';
    }

    sendBtn.addEventListener('click', send);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  }

  /* ── 9. RÉSEAU SOCIAL ────────────────────────────────────── */
  function initSocial() {
    const feedDiv = document.getElementById('social-feed');
    const postTxt = document.getElementById('new-post-txt');
    const postBtn = document.getElementById('btn-new-post');
    if (!feedDiv) return;

    function savePosts() { localStorage.setItem('arm_social', JSON.stringify(socialPosts)); }

    function renderFeed() {
      feedDiv.innerHTML = socialPosts.map(p => `
        <div class="arm-post" id="post-${p.id}">
          <div class="arm-post-hd">
            <div class="arm-post-av" style="background:${p.avc}1f;color:${p.avc}">${p.av}</div>
            <div><div style="font-weight:600;font-size:15px;color:${TXT}">${p.author}</div>
            <div style="font-size:12px;color:${MUT}">🕐 ${p.time}</div></div>
          </div>
          <p style="font-size:14px;line-height:1.65;color:${TXT};margin:0">${p.content}</p>
          <div class="arm-post-actions">
            <button class="arm-post-btn${p.liked?' liked':''}" data-like="${p.id}">👍 <span id="likes-${p.id}">${p.likes}</span></button>
            <button class="arm-post-btn">💬 ${p.comments}</button>
            <button class="arm-post-btn">🔗 Partager</button>
          </div>
        </div>`).join('');
    }

    if (postBtn && postTxt) {
      postBtn.addEventListener('click', () => {
        const txt = postTxt.value.trim();
        if (!txt) return;
        socialPosts.unshift({ id: Date.now(), author: 'Militant ARM', av: 'M', avc: G, time: 'maintenant', content: txt, likes: 0, comments: 0, liked: false });
        postTxt.value = '';
        savePosts();
        renderFeed();
      });
    }

    document.addEventListener('click', e => {
      const likeBtn = e.target.closest('[data-like]');
      if (!likeBtn) return;
      const id = parseInt(likeBtn.dataset.like);
      const p = socialPosts.find(x => x.id === id);
      if (!p) return;
      p.liked = !p.liked;
      p.likes += p.liked ? 1 : -1;
      savePosts();
      renderFeed();
    });
  }

  /* ── 10. CHARTS ──────────────────────────────────────────── */
  function initCharts() {
    document.querySelectorAll('[data-don]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-don]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('#arm-dons-stats .arm-pane').forEach(p => p.classList.remove('active'));
        const pane = document.getElementById('don-' + tab.dataset.don);
        if (pane) { pane.classList.add('active'); initChartIfNeeded(); }
      });
    });

    function initChartIfNeeded() {
      if (typeof Chart === 'undefined') return;
      const chartEl = document.getElementById('don-chart-canvas');
      if (chartEl && !chartEl._chart) {
        chartEl._chart = new Chart(chartEl, {
          type: 'line',
          data: { labels: ['Jan','Fév','Mar','Avr','Mai','Jun'], datasets: [{ label: 'Dons FCFA', data: [245000,380000,310000,520000,480000,690000], borderColor: G, backgroundColor: G + '22', fill: true, tension: 0.4 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: MUT } }, y: { ticks: { color: MUT, callback: v => (v/1000)+'k' } } } }
        });
      }
      const pieEl = document.getElementById('don-pie-canvas');
      if (pieEl && !pieEl._chart) {
        pieEl._chart = new Chart(pieEl, {
          type: 'doughnut',
          data: { labels: ['Orange Money','BMS','Visa/MC','Moov Money'], datasets: [{ data: [45,30,15,10], backgroundColor: ['#FF6600', G, '#1a56db', '#0066CC'] }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
        const legend = document.getElementById('don-pie-legend');
        if (legend) legend.innerHTML = [['Orange Money','#FF6600'],[' BMS Virement',G],['Visa/MC','#1a56db'],['Moov Money','#0066CC']].map(([n,c],i)=>`<div style="display:flex;gap:10px;align-items:center;margin-bottom:12px"><div style="width:13px;height:13px;border-radius:3px;background:${c}"></div><span style="font-size:14px;color:${TXT}">${n}</span><span style="color:${MUT};font-size:14px">${[45,30,15,10][i]}%</span></div>`).join('');
      }
      const barEl = document.getElementById('sect-bar-canvas');
      if (barEl && !barEl._chart) {
        barEl._chart = new Chart(barEl, {
          type: 'bar',
          data: { labels: ['Bamako','Sikasso','Kayes','Gao'], datasets: [{ label: 'Projets', data: [45,28,19,12], backgroundColor: GD, borderRadius: 4 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: MUT } }, y: { ticks: { color: MUT } } } }
        });
      }
    }
    setTimeout(initChartIfNeeded, 500);
  }

  /* ── 11. TABS SECTIONS ───────────────────────────────────── */
  function initSectionTabs() {
    document.addEventListener('click', e => {
      const tab = e.target.closest('[data-sect]');
      if (!tab) return;
      document.querySelectorAll('[data-sect]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('#sections-arm .arm-pane').forEach(p => p.classList.remove('active'));
      const pane = document.getElementById('sect-' + tab.dataset.sect);
      if (pane) { pane.classList.add('active'); initCharts(); }
    });
  }

  /* ── 12. INIT ────────────────────────────────────────────── */
  function init() {
    injectSections();
    injectNavItems();
    initCarteMali();
    initTV();
    initAI();
    initSocial();
    initCharts();
    initSectionTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
