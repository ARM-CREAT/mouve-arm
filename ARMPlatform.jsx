import { useState, useRef, useEffect } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const G = "#14a44d", GD = "#e8a800", RD = "#ce1126";
const BG = "#050c1a", CARD = "#0b1827", SURF = "#0f2035", BRD = "#1a2e46", TXT = "#dde6f0", MUT = "#607a96";

const NAV = [
  { id: "home", icon: "🏠", label: "Accueil" },
  { id: "join", icon: "🪪", label: "Adhésion" },
  { id: "map", icon: "🗺️", label: "Carte Mali" },
  { id: "tv", icon: "📺", label: "ARM TV" },
  { id: "ai", icon: "🤖", label: "MALI-IA" },
  { id: "social", icon: "💬", label: "Réseau" },
  { id: "donations", icon: "💛", label: "Dons" },
  { id: "sections", icon: "👥", label: "Sections" },
  { id: "archives", icon: "📁", label: "Archives" },
];

const CITIES = [
  { id: "bamako", name: "Bamako", x: 21, y: 73, members: 1240, head: "Lassine Diakité", events: 8, bureaux: 12, col: G },
  { id: "kangaba", name: "Kangaba", x: 17, y: 80, members: 340, head: "Fatoumata Coulibaly", events: 3, bureaux: 4, col: GD },
  { id: "kayes", name: "Kayes", x: 8, y: 58, members: 520, head: "Mamadou Traoré", events: 4, bureaux: 6, col: RD },
  { id: "sikasso", name: "Sikasso", x: 32, y: 84, members: 680, head: "Ibrahim Sanogo", events: 5, bureaux: 8, col: G },
  { id: "gao", name: "Gao", x: 75, y: 50, members: 290, head: "Almou Ag Abou", events: 2, bureaux: 3, col: GD },
  { id: "tombouctou", name: "Tombouctou", x: 49, y: 32, members: 180, head: "Mohamed Cissé", events: 2, bureaux: 3, col: RD },
];

const POSTS_INIT = [
  { id: 1, author: "Mariama Diallo", av: "M", time: "2h", content: "Fiers de représenter l'ARM à Sikasso ! La jeunesse malienne se lève pour un Mali meilleur. ✊🇲🇱", likes: 47, comments: 12, liked: false, col: G },
  { id: 2, author: "Amadou Koné", av: "A", time: "5h", content: "Réunion du bureau exécutif ce weekend à Bamako. Tous les responsables régionaux sont invités. Agenda en pièce jointe ⬇️", likes: 89, comments: 24, liked: false, col: GD },
  { id: 3, author: "Section Jeunesse ARM", av: "J", time: "1j", content: "Formation entrepreneuriat : 50 jeunes formés cette semaine à Bamako ! L'avenir du Mali se construit maintenant. 💪🔥", likes: 134, comments: 41, liked: false, col: RD },
];

const DON_DATA = [
  { m: "Jan", v: 245000 }, { m: "Fév", v: 380000 }, { m: "Mar", v: 310000 },
  { m: "Avr", v: 520000 }, { m: "Mai", v: 480000 }, { m: "Jun", v: 690000 },
];
const PIE_DATA = [
  { name: "Orange Money", value: 45, color: "#FF6600" },
  { name: "BMS Virement", value: 30, color: G },
  { name: "Visa/MC", value: 15, color: "#1a56db" },
  { name: "Moov Money", value: 10, color: "#0066CC" },
];
const DONS_HIST = [
  { date: "15/05/2026", nom: "Amadou Traoré", montant: "25 000 FCFA", mode: "Orange Money", recu: "REC-2026-0847" },
  { date: "12/05/2026", nom: "Diaspora Paris", montant: "150 EUR", mode: "Visa", recu: "REC-2026-0846" },
  { date: "08/05/2026", nom: "Kadiatou Bah", montant: "10 000 FCFA", mode: "Moov Money", recu: "REC-2026-0845" },
  { date: "02/05/2026", nom: "Anonyme", montant: "50 000 FCFA", mode: "BMS", recu: "REC-2026-0844" },
];
const VIDEOS = [
  { title: "Discours du Président – AG nationale 2026", dur: "18:42", views: "2.4k", icon: "🎤" },
  { title: "ARM Sikasso : Mobilisation massive", dur: "12:15", views: "1.8k", icon: "📍" },
  { title: "Programme économique ARM : Analyse", dur: "34:07", views: "3.1k", icon: "📊" },
  { title: "Jeunesse ARM : Formation entrepreneuriat", dur: "22:33", views: "1.2k", icon: "🎓" },
  { title: "Section femmes : Agriculture au Mali", dur: "15:48", views: "980", icon: "🌾" },
  { title: "Inauguration bureau communal – Gao", dur: "8:20", views: "750", icon: "🏛️" },
];

const css = (obj) => Object.entries(obj).map(([k, v]) => `${k.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)}:${v}`).join(";");

export default function ARMPlatform() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [member, setMember] = useState(null);
  const [form, setForm] = useState({ nom: "", prenom: "", tel: "", region: "Bamako", email: "", sexe: "Homme" });
  const [city, setCity] = useState(null);
  const [posts, setPosts] = useState(POSTS_INIT);
  const [newPost, setNewPost] = useState("");
  const [msgs, setMsgs] = useState([{ role: "assistant", text: "Bonjour ! Je suis MALI-IA, l'assistant officiel de l'ARM. Comment puis-je vous aider aujourd'hui ? Je peux répondre à vos questions sur le programme, les adhésions, les événements et plus encore." }]);
  const [chatIn, setChatIn] = useState("");
  const [chatLoad, setChatLoad] = useState(false);
  const [donTab, setDonTab] = useState("chart");
  const [tvTab, setTvTab] = useState("videos");
  const [sectTab, setSectTab] = useState("jeunesse");
  const [radio, setRadio] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollTo(0, chatRef.current.scrollHeight); }, [msgs]);

  const go = (p) => { setPage(p); setMenuOpen(false); };

  const register = () => {
    if (!form.nom || !form.prenom || !form.tel) return;
    setMember({ ...form, numero: "ARM-2026-" + String(Math.floor(Math.random() * 90000 + 10000)), date: new Date().toLocaleDateString("fr-FR") });
  };

  const sendAI = async () => {
    if (!chatIn.trim() || chatLoad) return;
    const q = chatIn; setChatIn(""); setChatLoad(true);
    const next = [...msgs, { role: "user", text: q }];
    setMsgs(next);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: "Tu es MALI-IA, l'assistant officiel de l'ARM (Alliance pour le Rassemblement Malien), mouvement citoyen malien apolitique. Tu aides les citoyens sur : le programme ARM, les adhésions, les sections régionales (Bamako, Kangaba, Kayes, Sikasso, Gao, Tombouctou), les événements, les dons. Valeurs : Fraternité, Liberté, Égalité. Réponds en français, sois chaleureux et concis.",
          messages: next.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }))
        })
      });
      const d = await r.json();
      setMsgs([...next, { role: "assistant", text: d.content?.[0]?.text || "Désolé, erreur technique. Réessayez." }]);
    } catch { setMsgs([...next, { role: "assistant", text: "Connexion impossible. Vérifiez votre connexion et réessayez." }]); }
    setChatLoad(false);
  };

  const likePost = (id) => setPosts(ps => ps.map(p => p.id === id ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p));
  const addPost = () => { if (!newPost.trim()) return; setPosts([{ id: Date.now(), author: member ? `${member.nom} ${member.prenom}` : "Militant ARM", av: member?.nom?.[0] || "M", time: "maintenant", content: newPost, likes: 0, comments: 0, liked: false, col: G }, ...posts]); setNewPost(""); };

  const S = {
    app: { background: BG, minHeight: "100vh", color: TXT, fontFamily: "'Outfit', 'Segoe UI', sans-serif", fontSize: 15 },
    nav: { background: "rgba(5,12,26,0.97)", backdropFilter: "blur(24px)", borderBottom: `1px solid ${BRD}`, position: "sticky", top: 0, zIndex: 100 },
    navIn: { maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58 },
    navLinks: { display: "flex", gap: 2, overflowX: "auto", padding: "0 4px" },
    nb: (a) => ({ padding: "6px 11px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: a ? 600 : 400, background: a ? G + "22" : "transparent", color: a ? G : MUT, fontFamily: "inherit", whiteSpace: "nowrap" }),
    main: { maxWidth: 1280, margin: "0 auto", padding: "28px 20px" },
    card: { background: CARD, border: `1px solid ${BRD}`, borderRadius: 16, padding: "22px 24px" },
    btn: (c = G, outline = false) => ({ background: outline ? "transparent" : c, color: outline ? c : "#fff", border: outline ? `1px solid ${c}40` : "none", borderRadius: 10, padding: "10px 22px", fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "inherit", lineHeight: 1.4 }),
    inp: { background: SURF, border: `1px solid ${BRD}`, borderRadius: 10, padding: "10px 14px", color: TXT, fontSize: 15, width: "100%", boxSizing: "border-box", fontFamily: "inherit", outline: "none" },
    g2: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 18 },
    g3: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16 },
    g4: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14 },
    tag: (c) => ({ background: c + "1a", color: c, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700, display: "inline-block" }),
    tabs: { display: "flex", gap: 6, marginBottom: 22, flexWrap: "wrap" },
    tab: (a) => ({ padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: a ? 600 : 400, background: a ? G + "1f" : "transparent", color: a ? G : MUT, fontFamily: "inherit" }),
    h2: { fontSize: 26, fontWeight: 700, margin: "0 0 22px", color: TXT },
    h3: { fontSize: 18, fontWeight: 700, margin: "0 0 14px" },
    row: { display: "flex", gap: 12, alignItems: "center" },
    sep: { borderBottom: `1px solid ${BRD}` },
    mb: (n = 16) => ({ marginBottom: n }),
  };

  const PAGES = {

    home: () => (
      <div>
        <div style={{ ...S.card, position: "relative", overflow: "hidden", marginBottom: 28, padding: "52px 40px", border: "none", background: `linear-gradient(130deg,#071220 0%,#0c1e30 60%,#071220 100%)` }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(ellipse 700px 500px at 70% 50%,${G}0d,transparent)`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 6, background: `linear-gradient(to bottom,${G} 33.3%,${GD} 33.3%,${GD} 66.6%,${RD} 66.6%)` }} />
          <div style={{ position: "relative" }}>
            <div style={{ ...S.row, gap: 8, marginBottom: 18 }}>
              {[G, GD, RD].map((c, i) => <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
              <span style={{ fontSize: 13, color: MUT, letterSpacing: 1 }}>FRATERNITÉ · LIBERTÉ · ÉGALITÉ</span>
            </div>
            <h1 style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.15, margin: "0 0 16px", maxWidth: 620 }}>
              Alliance pour le<br /><span style={{ color: G }}>Rassemblement Malien</span>
            </h1>
            <p style={{ color: MUT, fontSize: 18, margin: "0 0 30px", maxWidth: 540, lineHeight: 1.6 }}>
              Mouvement apolitique, indépendant et citoyen. Pour un Mali uni, fraternel et prospère.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={S.btn(G)} onClick={() => go("join")}>✊ Adhérer maintenant</button>
              <button style={S.btn(G, true)} onClick={() => go("ai")}>🤖 Parler à MALI-IA</button>
              <button style={S.btn(GD, true)} onClick={() => go("tv")}>📺 ARM TV Live</button>
            </div>
          </div>
        </div>

        <div style={{ ...S.g4, marginBottom: 28 }}>
          {[[G, "👥", "3 450", "Adhérents"], [GD, "🗺️", "6", "Sections actives"], [RD, "📅", "24", "Événements 2026"], [G, "💛", "2.6M FCFA", "Soutien collecté"]].map(([c, ic, n, l], i) => (
            <div key={i} style={{ ...S.card, textAlign: "center", padding: "20px 16px" }}>
              <div style={{ fontSize: 34, marginBottom: 8 }}>{ic}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: c }}>{n}</div>
              <div style={{ color: MUT, fontSize: 13, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ ...S.g2, marginBottom: 28 }}>
          <div style={S.card}>
            <h3 style={{ ...S.h3, color: G }}>📰 Dernières actualités</h3>
            {[["L'ARM lance sa plateforme numérique nationale", "20 mai 2026", "Annonce", G], ["Réunion des sections régionales à Bamako", "18 mai 2026", "Événement", GD], ["Section Sikasso : 200 nouveaux adhérents", "15 mai 2026", "Mobilisation", RD]].map(([t, d, cat, c], i) => (
              <div key={i} style={{ padding: "12px 0", ...(i < 2 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                <span style={S.tag(c)}>{cat}</span>
                <div style={{ fontWeight: 600, margin: "6px 0 2px", fontSize: 14 }}>{t}</div>
                <div style={{ color: MUT, fontSize: 13 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={S.card}>
            <h3 style={{ ...S.h3, color: GD }}>📅 Prochains événements</h3>
            {[["AG nationale ARM – Bamako", "1 juin", "Salle Modibo Kéïta"], ["Forum jeunesse – Sikasso", "8 juin", "Maison des jeunes"], ["Réunion section Kayes", "15 juin", "Kayes Centre"]].map(([t, d, l], i) => (
              <div key={i} style={{ display: "flex", gap: 14, padding: "12px 0", ...(i < 2 ? { borderBottom: `1px solid ${BRD}` } : {}), alignItems: "flex-start" }}>
                <div style={{ background: GD + "1f", borderRadius: 10, padding: "8px 10px", textAlign: "center", minWidth: 52, flexShrink: 0 }}>
                  <div style={{ color: GD, fontWeight: 800, fontSize: 17 }}>{d.split(" ")[0]}</div>
                  <div style={{ color: MUT, fontSize: 11 }}>{d.split(" ")[1]}</div>
                </div>
                <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div><div style={{ color: MUT, fontSize: 13, marginTop: 2 }}>📍 {l}</div></div>
              </div>
            ))}
          </div>
        </div>

        <div style={S.g3}>
          {NAV.filter(n => n.id !== "home").map(n => (
            <button key={n.id} onClick={() => go(n.id)} style={{ ...S.card, cursor: "pointer", textAlign: "left", color: TXT, fontFamily: "inherit", border: `1px solid ${BRD}`, background: CARD, transition: "border-color 0.2s,background 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = G; e.currentTarget.style.background = G + "0a"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = BRD; e.currentTarget.style.background = CARD; }}>
              <div style={{ fontSize: 30, marginBottom: 10 }}>{n.icon}</div>
              <div style={{ fontWeight: 600 }}>{n.label}</div>
            </button>
          ))}
        </div>
      </div>
    ),

    join: () => (
      <div>
        <h2 style={S.h2}>✊ Adhésion & Carte Numérique Officielle</h2>
        <div style={S.g2}>
          <div style={S.card}>
            <h3 style={S.h3}>Formulaire d'adhésion</h3>
            <p style={{ color: MUT, marginBottom: 20, fontSize: 14, lineHeight: 1.6 }}>L'adhésion est <strong style={{ color: G }}>gratuite</strong>. Remplissez le formulaire ci-dessous pour recevoir votre carte numérique officielle ARM avec votre numéro d'adhérent unique.</p>
            {[["nom", "Nom *", "ex: Diakité"], ["prenom", "Prénom *", "ex: Lassine"], ["tel", "Téléphone *", "+223 XX XX XX XX"], ["email", "Email", "votre@email.com"]].map(([k, l, p]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 13, color: MUT, marginBottom: 6 }}>{l}</label>
                <input style={S.inp} placeholder={p} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
              </div>
            ))}
            <div style={{ ...S.g2, marginBottom: 14, gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, color: MUT, marginBottom: 6 }}>Région</label>
                <select style={{ ...S.inp, cursor: "pointer" }} value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                  {["Bamako", "Kayes", "Kangaba", "Sikasso", "Ségou", "Mopti", "Tombouctou", "Gao", "Diaspora"].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: MUT, marginBottom: 6 }}>Sexe</label>
                <select style={{ ...S.inp, cursor: "pointer" }} value={form.sexe} onChange={e => setForm({ ...form, sexe: e.target.value })}>
                  <option>Homme</option><option>Femme</option>
                </select>
              </div>
            </div>
            <button style={{ ...S.btn(G), width: "100%", marginTop: 4, padding: "13px" }} onClick={register}>✓ Valider mon adhésion</button>
          </div>

          <div>
            {member ? (
              <div>
                <div style={{ ...S.card, border: `2px solid ${G}40`, position: "relative", overflow: "hidden", marginBottom: 14 }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 7, background: `linear-gradient(to bottom,${G} 33.3%,${GD} 33.3%,${GD} 66.6%,${RD} 66.6%)` }} />
                  <div style={{ position: "absolute", top: -50, right: -50, width: 150, height: 150, borderRadius: "50%", background: G + "0c" }} />
                  <div style={{ paddingLeft: 16, position: "relative" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
                      <div>
                        <div style={{ fontSize: 11, letterSpacing: 2, color: MUT, textTransform: "uppercase" }}>Alliance pour le Rassemblement Malien</div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: G, marginTop: 2 }}>CARTE DE MILITANT</div>
                      </div>
                      <div style={{ fontSize: 34 }}>🇲🇱</div>
                    </div>
                    <div style={{ fontSize: 27, fontWeight: 800, marginBottom: 4 }}>{member.nom} {member.prenom}</div>
                    <div style={{ color: MUT, marginBottom: 16, fontSize: 14 }}>📍 {member.region} · {member.sexe}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                      <div>
                        <div style={{ fontSize: 11, color: MUT, letterSpacing: 1 }}>N° ADHÉRENT</div>
                        <div style={{ fontSize: 21, fontWeight: 800, color: GD, letterSpacing: 2, marginTop: 2 }}>{member.numero}</div>
                        <div style={{ fontSize: 12, color: MUT, marginTop: 6 }}>Depuis le {member.date}</div>
                      </div>
                      <div style={{ background: SURF, borderRadius: 10, padding: 10 }}>
                        <div style={{ fontSize: 10, color: MUT, marginBottom: 4 }}>QR CODE</div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,7px)", gap: 2 }}>
                          {Array.from({ length: 36 }, (_, i) => <div key={i} style={{ width: 7, height: 7, background: [0,1,2,3,4,5,6,11,12,17,18,23,24,29,30,31,32,33,34,35,7,13,19,25,8,10,15,16,21,22,27].includes(i) ? G : "transparent", borderRadius: 1 }} />)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button style={{ ...S.btn(G), flex: 1 }}>⬇️ Télécharger</button>
                  <button style={{ ...S.btn(G, true), flex: 1 }}>📤 Partager</button>
                </div>
              </div>
            ) : (
              <div style={{ ...S.card, textAlign: "center", padding: 56 }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🪪</div>
                <h3 style={S.h3}>Votre carte numérique</h3>
                <p style={{ color: MUT, lineHeight: 1.6 }}>Remplissez le formulaire pour générer votre carte officielle ARM avec un numéro d'adhérent unique et un QR code.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    ),

    map: () => (
      <div>
        <h2 style={S.h2}>🗺️ Carte Interactive du Mali — Sections ARM</h2>
        <div style={S.g2}>
          <div style={S.card}>
            <div style={{ position: "relative", width: "100%", paddingTop: "82%", borderRadius: 12, overflow: "hidden", background: `linear-gradient(175deg,#0e2a40 0%,#0a1f30 40%,#122b1a 100%)` }}>
              <svg viewBox="0 0 100 100" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="sahara" cx="50%" cy="30%" r="60%">
                    <stop offset="0%" stopColor={GD} stopOpacity="0.08" />
                    <stop offset="100%" stopColor={GD} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 L8,60 L7,42 L10,28 Z" fill="none" stroke={G + "30"} strokeWidth="0.8" />
                <path d="M14,14 L30,8 L55,10 L78,16 L92,28 L94,48 L55,40 L30,44 L8,60 L7,42 L10,28 Z" fill="url(#sahara)" />
                <path d="M8,60 L30,44 L55,40 L94,48 L88,62 L80,74 L68,84 L55,90 L40,90 L26,84 L16,74 Z" fill={G + "0c"} />
                <path d="M12,66 Q22,60 30,63 Q42,68 52,60 Q62,52 74,55" fill="none" stroke="#1e6fcc" strokeWidth="0.7" opacity="0.5" />
                {CITIES.map(c => (
                  <g key={c.id} onClick={() => setCity(city?.id === c.id ? null : c)} style={{ cursor: "pointer" }}>
                    <circle cx={c.x} cy={c.y} r={city?.id === c.id ? 4.5 : 3.5} fill={c.col} opacity={city?.id === c.id ? 1 : 0.85} />
                    <circle cx={c.x} cy={c.y} r={city?.id === c.id ? 7 : 6} fill={c.col} opacity={city?.id === c.id ? 0.25 : 0.12} />
                    <text x={c.x + (c.id === "bamako" ? -12 : 5)} y={c.y + (c.id === "bamako" ? -5 : 1.2)} fontSize="4" fill={TXT} fontFamily="sans-serif" fontWeight="700" opacity="0.9">{c.name}</text>
                  </g>
                ))}
              </svg>
            </div>
            <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {CITIES.map(c => (
                <button key={c.id} onClick={() => setCity(city?.id === c.id ? null : c)} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${city?.id === c.id ? c.col : BRD}`, background: city?.id === c.id ? c.col + "1f" : "transparent", color: city?.id === c.id ? c.col : MUT, cursor: "pointer", fontSize: 13, fontFamily: "inherit", fontWeight: city?.id === c.id ? 600 : 400 }}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {city ? (
              <div style={S.card}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <div style={{ background: city.col + "1f", borderRadius: 12, padding: "10px 18px" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: city.col }}>{city.name}</div>
                  </div>
                  <span style={S.tag(city.col)}>Section ARM</span>
                </div>
                {[["👤", "Responsable régional", city.head], ["👥", "Membres inscrits", city.members.toLocaleString("fr-FR")], ["🏛️", "Bureaux communaux", city.bureaux], ["📅", "Événements 2026", city.events]].map(([ic, l, v], i) => (
                  <div key={i} style={{ display: "flex", gap: 14, padding: "11px 0", ...(i < 3 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                    <span style={{ fontSize: 22 }}>{ic}</span>
                    <div><div style={{ fontSize: 12, color: MUT }}>{l}</div><div style={{ fontWeight: 600 }}>{v}</div></div>
                  </div>
                ))}
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 12, color: MUT, marginBottom: 10 }}>Bureaux communaux actifs</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {Array.from({ length: city.bureaux }, (_, i) => <span key={i} style={S.tag(city.col)}>Commune {i + 1}</span>)}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ ...S.card, textAlign: "center", padding: 48 }}>
                <div style={{ fontSize: 52, marginBottom: 12 }}>🗺️</div>
                <p style={{ color: MUT, lineHeight: 1.6 }}>Cliquez sur une ville pour afficher les détails de la section ARM locale.</p>
              </div>
            )}
            <div style={S.card}>
              <h3 style={S.h3}>📊 Répartition des adhérents</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={CITIES.map(c => ({ name: c.name, v: c.members }))}>
                  <XAxis dataKey="name" stroke={MUT} tick={{ fontSize: 11 }} />
                  <YAxis stroke={MUT} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: CARD, border: `1px solid ${BRD}`, borderRadius: 8, fontSize: 13 }} />
                  <Bar dataKey="v" fill={G} radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    ),

    tv: () => (
      <div>
        <h2 style={S.h2}>📺 ARM TV — Journal & Télévision Web</h2>
        <div style={{ ...S.card, background: "#1a0606", border: `1px solid ${RD}30`, marginBottom: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={S.row}>
            <div style={{ background: RD, borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 700, animation: "pulse 1.5s infinite" }}>🔴 LIVE</div>
            <div>
              <div style={{ fontWeight: 600 }}>ARM Live — Actualités Maliennes en Direct</div>
              <div style={{ fontSize: 13, color: MUT }}>1 247 spectateurs · Démarré il y a 2h</div>
            </div>
          </div>
          <button style={S.btn(RD)}>▶️ Rejoindre le direct</button>
        </div>

        <div style={S.tabs}>
          {[["videos", "🎬 Vidéos"], ["live", "🔴 Directs"], ["radio", "📻 Radio Web"], ["podcasts", "🎙️ Podcasts"]].map(([id, l]) => (
            <button key={id} style={S.tab(tvTab === id)} onClick={() => setTvTab(id)}>{l}</button>
          ))}
        </div>

        {tvTab === "videos" && (
          <div style={S.g3}>
            {VIDEOS.map((v, i) => (
              <div key={i} style={{ ...S.card, cursor: "pointer", padding: 16 }}
                onMouseEnter={e => e.currentTarget.style.borderColor = G}
                onMouseLeave={e => e.currentTarget.style.borderColor = BRD}>
                <div style={{ background: SURF, borderRadius: 10, height: 110, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, marginBottom: 12, position: "relative" }}>
                  {v.icon}
                  <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ background: "rgba(0,0,0,0.5)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶️</div>
                  </div>
                  <div style={{ position: "absolute", bottom: 7, right: 7, background: "rgba(0,0,0,0.75)", borderRadius: 5, padding: "2px 7px", fontSize: 11 }}>{v.dur}</div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, lineHeight: 1.4 }}>{v.title}</div>
                <div style={{ color: MUT, fontSize: 13 }}>👁️ {v.views} vues</div>
              </div>
            ))}
          </div>
        )}

        {tvTab === "live" && (
          <div style={S.card}>
            <div style={{ background: "#0a0a0a", borderRadius: 12, height: 320, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 18 }}>
              <div style={{ fontSize: 60 }}>📺</div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>ARM TV – Streaming Live</div>
              <div style={{ color: MUT, fontSize: 14 }}>Intégration YouTube Live · Facebook Live · RTMP</div>
              <div style={{ display: "flex", gap: 10 }}>
                <button style={S.btn(RD)}>🔴 Démarrer un live</button>
                <button style={S.btn(G, true)}>📺 Planifier un direct</button>
              </div>
            </div>
            <p style={{ color: MUT, fontSize: 14, lineHeight: 1.6 }}>La plateforme ARM TV supporte le streaming live en HD/4K via YouTube Live, Facebook Live ou un serveur RTMP dédié ARM. Capacité : illimitée de spectateurs simultanés.</p>
          </div>
        )}

        {tvTab === "radio" && (
          <div style={S.card}>
            <div style={{ textAlign: "center", padding: "32px 16px" }}>
              <div style={{ fontSize: 72, marginBottom: 16 }}>📻</div>
              <h3 style={S.h3}>ARM Radio Web</h3>
              <p style={{ color: MUT, marginBottom: 24, lineHeight: 1.6, maxWidth: 480, margin: "0 auto 24px" }}>Radio citoyenne malienne 24h/24. Actualités, débats, musique malienne, programmes culturels.</p>
              <div style={{ background: SURF, borderRadius: 16, padding: 24, maxWidth: 420, margin: "0 auto 20px" }}>
                <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 16 }}>🎵 Journal de 20h ARM</div>
                <div style={{ color: MUT, fontSize: 14, marginBottom: 16 }}>En direct · Actualités nationales</div>
                <div style={{ background: BRD, borderRadius: 8, height: 5, marginBottom: 14 }}>
                  <div style={{ background: `linear-gradient(90deg,${G},${GD})`, height: 5, borderRadius: 8, width: radio ? "45%" : "0%", transition: "width 0.4s" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: MUT, marginBottom: 16 }}>
                  <span>{radio ? "18:23" : "00:00"}</span><span>40:00</span>
                </div>
                <button style={{ ...S.btn(radio ? RD : G), width: "100%", padding: 12 }} onClick={() => setRadio(!radio)}>
                  {radio ? "⏸️ Pause" : "▶️ Écouter en direct"}
                </button>
              </div>
              <div style={S.g3}>
                {[["Matinale ARM", "6h-9h"], ["Midi Info", "12h-14h"], ["Journal 20h", "20h-21h"], ["Nuit Malienne", "22h-0h"]].map(([n, h], i) => (
                  <div key={i} style={{ ...S.card, padding: "12px 16px", textAlign: "center" }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{n}</div>
                    <div style={{ color: MUT, fontSize: 13 }}>{h}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tvTab === "podcasts" && (
          <div>
            {[["Mali 2030 : La vision ARM", "52 min", "Ep. 12", "Analyse du programme économique ARM avec des experts maliens"], ["Jeunesse et démocratie au Mali", "38 min", "Ep. 11", "Table ronde avec la section jeunesse ARM"], ["La femme malienne au cœur du développement", "45 min", "Ep. 10", "Interview des responsables de la section femmes"], ["Décentralisation et sections régionales", "41 min", "Ep. 9", "Présentation des 6 sections ARM actives au Mali"]].map(([t, dur, ep, desc], i) => (
              <div key={i} style={{ ...S.card, marginBottom: 12, display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ background: G + "1f", borderRadius: 12, width: 58, height: 58, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>🎙️</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
                    <span style={S.tag(G)}>{ep}</span>
                  </div>
                  <div style={{ color: MUT, fontSize: 13, margin: "3px 0" }}>{desc}</div>
                  <div style={{ color: MUT, fontSize: 12 }}>⏱️ {dur}</div>
                </div>
                <button style={{ ...S.btn(G), padding: "8px 16px", fontSize: 13, flexShrink: 0 }}>▶</button>
              </div>
            ))}
          </div>
        )}
      </div>
    ),

    ai: () => (
      <div>
        <h2 style={S.h2}>🤖 MALI-IA — Assistant Officiel ARM</h2>
        <div style={S.g2}>
          <div style={{ ...S.card, display: "flex", flexDirection: "column", height: 540 }}>
            <div style={{ ...S.row, marginBottom: 18, paddingBottom: 16, borderBottom: `1px solid ${BRD}` }}>
              <div style={{ background: G + "1f", borderRadius: 12, width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🤖</div>
              <div>
                <div style={{ fontWeight: 700 }}>MALI-IA</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: MUT }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: G }} /> En ligne · Propulsé par Claude AI
                </div>
              </div>
            </div>
            <div ref={chatRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, marginBottom: 16, paddingRight: 4 }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: "flex", flexDirection: m.role === "user" ? "row-reverse" : "row", gap: 10, alignItems: "flex-end" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: m.role === "user" ? GD + "1f" : G + "1f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{m.role === "user" ? "👤" : "🤖"}</div>
                  <div style={{ maxWidth: "74%", background: m.role === "user" ? GD + "15" : SURF, border: `1px solid ${m.role === "user" ? GD + "25" : BRD}`, borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", padding: "10px 14px", fontSize: 14, lineHeight: 1.6, color: TXT }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {chatLoad && (
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ fontSize: 18 }}>🤖</div>
                  <div style={{ background: SURF, borderRadius: 12, padding: "10px 16px", color: MUT, fontSize: 14 }}>MALI-IA réfléchit…</div>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <input style={{ ...S.inp, flex: 1 }} placeholder="Posez votre question à MALI-IA…" value={chatIn} onChange={e => setChatIn(e.target.value)} onKeyDown={e => e.key === "Enter" && sendAI()} />
              <button style={{ ...S.btn(G), padding: "10px 16px", fontSize: 18 }} onClick={sendAI} disabled={chatLoad}>➤</button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={S.card}>
              <h3 style={S.h3}>💡 Questions fréquentes</h3>
              {["Quel est le programme économique de l'ARM ?", "Comment adhérer à l'ARM ?", "Où sont les bureaux ARM à Bamako ?", "Quels sont les prochains événements ?", "Quels projets pour la jeunesse malienne ?", "Comment faire un don à l'ARM ?"].map((q, i) => (
                <button key={i} onClick={() => setChatIn(q)} style={{ display: "block", width: "100%", textAlign: "left", background: SURF, border: `1px solid ${BRD}`, borderRadius: 9, padding: "10px 14px", marginBottom: 8, color: TXT, cursor: "pointer", fontSize: 13, fontFamily: "inherit", lineHeight: 1.4 }}>
                  💬 {q}
                </button>
              ))}
            </div>
            <div style={{ ...S.card, borderColor: G + "40" }}>
              <h3 style={{ ...S.h3, color: G }}>🧠 Capacités MALI-IA</h3>
              {["Programme & politique ARM", "Informations adhésion", "Sections régionales", "Événements & agenda", "Questions citoyennes Mali", "Disponible en bambara"].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", ...(i < 5 ? { borderBottom: `1px solid ${BRD}` } : {}), fontSize: 14 }}>
                  <span style={{ color: G }}>✓</span> {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),

    social: () => (
      <div>
        <h2 style={S.h2}>💬 Réseau Social ARM — Espace Militants</h2>
        <div style={S.g2}>
          <div>
            <div style={{ ...S.card, marginBottom: 18 }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: G + "1f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👤</div>
                <textarea style={{ ...S.inp, minHeight: 80, resize: "none" }} placeholder="Partagez une idée, un appel à mobilisation, un message pour vos camarades…" value={newPost} onChange={e => setNewPost(e.target.value)} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  {["📷", "🎬", "📅", "🗳️"].map((ic, i) => <button key={i} style={{ background: SURF, border: `1px solid ${BRD}`, borderRadius: 8, padding: "7px 12px", cursor: "pointer", fontSize: 15 }}>{ic}</button>)}
                </div>
                <button style={S.btn(G)} onClick={addPost}>Publier</button>
              </div>
            </div>

            {posts.map(p => (
              <div key={p.id} style={{ ...S.card, marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: p.col + "22", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: p.col, fontSize: 16, flexShrink: 0 }}>{p.av}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{p.author}</div>
                    <div style={{ fontSize: 12, color: MUT }}>🕐 {p.time}</div>
                  </div>
                </div>
                <p style={{ marginBottom: 14, lineHeight: 1.65, fontSize: 14 }}>{p.content}</p>
                <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${BRD}` }}>
                  {[["👍", p.likes, p.liked, GD, () => likePost(p.id)], ["💬", p.comments, false, G, () => {}], ["🔗", "Partager", false, MUT, () => {}]].map(([ic, n, active, c, fn], j) => (
                    <button key={j} onClick={fn} style={{ display: "flex", gap: 6, alignItems: "center", background: active ? c + "1f" : SURF, border: `1px solid ${active ? c + "40" : BRD}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", color: active ? c : MUT, fontFamily: "inherit", fontSize: 13 }}>
                      {ic} {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={S.card}>
              <h3 style={S.h3}>🔥 Tendances</h3>
              {["#MaliUni", "#ARM2026", "#JeunesseARM", "#BamakoVille", "#ProjetMali"].map((t, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", ...(i < 4 ? { borderBottom: `1px solid ${BRD}` } : {}), fontSize: 14 }}>
                  <span style={{ color: G, fontWeight: 600 }}>{t}</span>
                  <span style={{ color: MUT }}>{[487, 312, 256, 198, 143][i]} posts</span>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={S.h3}>👥 Militants actifs</h3>
              {[["Mariama Diallo", "Bamako", "M", G], ["Amadou Koné", "Sikasso", "A", GD], ["Fatoumata Sy", "Kayes", "F", RD], ["Boubacar Traoré", "Gao", "B", G]].map(([n, r, av, c], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "9px 0", ...(i < 3 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: c + "1f", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: c, fontSize: 14 }}>{av}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{n}</div>
                    <div style={{ color: MUT, fontSize: 12 }}>📍 {r}</div>
                  </div>
                  <button style={{ ...S.btn(SURF, true), padding: "4px 12px", fontSize: 12, border: `1px solid ${BRD}`, color: MUT }}>Suivre</button>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={S.h3}>🏅 Sections spéciales</h3>
              {[["Espace Jeunesse", "💬 128 membres actifs", G], ["Espace Femmes", "💬 94 membres actifs", RD], ["Entrepreneurs", "💬 67 membres actifs", GD]].map(([n, s, c], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", ...(i < 2 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{n}</div>
                    <div style={{ color: MUT, fontSize: 12 }}>{s}</div>
                  </div>
                  <button style={{ ...S.btn(c, true), padding: "4px 12px", fontSize: 12 }}>Rejoindre</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),

    donations: () => (
      <div>
        <h2 style={S.h2}>💛 Dons & Finances ARM</h2>
        <div style={{ ...S.g3, marginBottom: 24 }}>
          {[[GD, "💰", "2 625 000 FCFA", "Total collecté"], [G, "👥", "347", "Donateurs"], [RD, "📊", "7 567 FCFA", "Don moyen"]].map(([c, ic, n, l], i) => (
            <div key={i} style={{ ...S.card, textAlign: "center" }}><div style={{ fontSize: 34 }}>{ic}</div><div style={{ fontSize: 22, fontWeight: 800, color: c, margin: "6px 0 2px" }}>{n}</div><div style={{ color: MUT, fontSize: 13 }}>{l}</div></div>
          ))}
        </div>

        <div style={S.tabs}>
          {[["chart", "📈 Évolution"], ["pie", "🥧 Répartition"], ["history", "📋 Historique"], ["receipt", "🧾 Reçus"]].map(([id, l]) => (
            <button key={id} style={S.tab(donTab === id)} onClick={() => setDonTab(id)}>{l}</button>
          ))}
        </div>

        {donTab === "chart" && (
          <div style={S.card}>
            <h3 style={S.h3}>📈 Évolution des dons — 6 derniers mois</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={DON_DATA}>
                <defs><linearGradient id="aG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={G} stopOpacity={0.25} /><stop offset="95%" stopColor={G} stopOpacity={0} /></linearGradient></defs>
                <XAxis dataKey="m" stroke={MUT} tick={{ fill: MUT, fontSize: 12 }} />
                <YAxis stroke={MUT} tick={{ fill: MUT, fontSize: 12 }} tickFormatter={v => (v / 1000) + "k"} />
                <Tooltip formatter={v => [v.toLocaleString("fr-FR") + " FCFA", "Montant"]} contentStyle={{ background: CARD, border: `1px solid ${BRD}`, borderRadius: 8 }} />
                <Area type="monotone" dataKey="v" stroke={G} fill="url(#aG)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {donTab === "pie" && (
          <div style={S.card}>
            <h3 style={S.h3}>🥧 Répartition par mode de paiement</h3>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 32 }}>
              <ResponsiveContainer width={240} height={240}>
                <PieChart><Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={100} dataKey="value">{PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip formatter={v => [v + "%", "Part"]} contentStyle={{ background: CARD, border: `1px solid ${BRD}`, borderRadius: 8 }} /></PieChart>
              </ResponsiveContainer>
              <div>{PIE_DATA.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                  <div style={{ width: 13, height: 13, borderRadius: 3, background: d.color }} />
                  <span style={{ fontSize: 14 }}>{d.name}</span>
                  <span style={{ color: MUT, fontSize: 14 }}>{d.value}%</span>
                </div>
              ))}</div>
            </div>
          </div>
        )}

        {donTab === "history" && (
          <div style={S.card}>
            <h3 style={S.h3}>📋 Historique des dons</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead><tr>{["Date", "Donateur", "Montant", "Mode", "N° Reçu"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, color: MUT, borderBottom: `1px solid ${BRD}`, fontWeight: 500 }}>{h}</th>)}</tr></thead>
                <tbody>{DONS_HIST.map((d, i) => (
                  <tr key={i}>{[d.date, d.nom, <span style={{ color: GD, fontWeight: 700 }}>{d.montant}</span>, d.mode, <span style={{ color: G, fontSize: 12 }}>{d.recu}</span>].map((c, j) => (
                    <td key={j} style={{ padding: "12px 14px", borderBottom: `1px solid ${BRD}` }}>{c}</td>
                  ))}</tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}

        {donTab === "receipt" && (
          <div style={{ ...S.g2, alignItems: "start" }}>
            <div style={S.card}>
              <h3 style={S.h3}>🧾 Aperçu reçu officiel</h3>
              <div style={{ background: "#fff", color: "#111", borderRadius: 12, padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${G}`, paddingBottom: 12, marginBottom: 16 }}>
                  <div><div style={{ fontWeight: 800, fontSize: 17, color: G }}>ARM — Mali</div><div style={{ fontSize: 12, color: "#555" }}>Alliance pour le Rassemblement Malien</div></div>
                  <div style={{ textAlign: "right" }}><div style={{ fontWeight: 700 }}>REÇU OFFICIEL</div><div style={{ fontSize: 12, color: "#777" }}>REC-2026-0847</div></div>
                </div>
                {[["Donateur", "Amadou Traoré"], ["Montant", "25 000 FCFA"], ["Mode", "Orange Money"], ["Date", "15/05/2026"], ["Objet", "Soutien au mouvement ARM"]].map(([k, v], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #eee", fontSize: 14 }}>
                    <span style={{ color: "#666" }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
                <div style={{ textAlign: "center", marginTop: 16, fontSize: 11, color: "#aaa" }}>ARM · Bamako, Sebenikoro · contact@arm-mali.org · Fraternité, Liberté, Égalité</div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <button style={{ ...S.btn(G), flex: 1 }}>⬇️ PDF</button>
                <button style={{ ...S.btn(G, true), flex: 1 }}>📧 Envoyer</button>
              </div>
            </div>
            <div style={S.card}>
              <h3 style={S.h3}>📤 Faire un don</h3>
              {[["Devise", "select", ["FCFA", "EUR", "USD", "MAD", "GBP"]], ["Montant", "number", []], ["Mode", "select", ["Orange Money", "Moov Money", "Visa/MC", "BMS"]]].map(([l, t, opts], i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", fontSize: 13, color: MUT, marginBottom: 6 }}>{l}</label>
                  {t === "select" ? <select style={{ ...S.inp, cursor: "pointer" }}>{opts.map(o => <option key={o}>{o}</option>)}</select> : <input type="number" style={S.inp} placeholder="Montant libre" />}
                </div>
              ))}
              <button style={{ ...S.btn(GD), width: "100%", marginTop: 4 }}>🔒 Procéder au paiement</button>
            </div>
          </div>
        )}
      </div>
    ),

    sections: () => (
      <div>
        <h2 style={S.h2}>👥 Sections ARM — Jeunesse, Femmes & Communautés</h2>
        <div style={S.tabs}>
          {[["jeunesse", "🎓 Jeunesse"], ["femmes", "👩 Femmes"], ["entreprise", "💼 Entrepreneuriat"], ["sport", "⚽ Sport"]].map(([id, l]) => (
            <button key={id} style={S.tab(sectTab === id)} onClick={() => setSectTab(id)}>{l}</button>
          ))}
        </div>

        {sectTab === "jeunesse" && (
          <div>
            <div style={{ ...S.card, background: G + "0c", borderColor: G + "40", marginBottom: 20, display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ fontSize: 56 }}>🎓</div>
              <div><h3 style={{ ...S.h3, color: G, margin: "0 0 6px" }}>Section Jeunesse ARM</h3><p style={{ color: MUT, margin: "0 0 10px", lineHeight: 1.6 }}>La jeunesse malienne au cœur du changement. Formation, engagement civique et leadership.</p><div style={{ display: "flex", gap: 8 }}><span style={S.tag(G)}>1 200 jeunes</span><span style={S.tag(GD)}>15–35 ans</span></div></div>
            </div>
            <div style={S.g3}>
              {[["🏛️", "Formation politique", "Ateliers citoyenneté, démocratie et engagement", "8 formations"], ["💼", "Emploi & Insertion", "Accompagnement professionnel des jeunes maliens", "340 accompagnés"], ["⭐", "Leadership", "Programme de développement du leadership jeune", "120 leaders"], ["💻", "Numérique", "Formation outils numériques et innovation", "200 formés"], ["🗣️", "Clubs débat", "Espaces de discussion et formation politique", "12 clubs"], ["🌍", "Échanges diaspora", "Connexion jeunes Mali–diaspora mondiale", "5 pays"]].map(([ic, t, d, n], i) => (
                <div key={i} style={S.card}><div style={{ fontSize: 32, marginBottom: 10 }}>{ic}</div><div style={{ fontWeight: 600, marginBottom: 4 }}>{t}</div><div style={{ color: MUT, fontSize: 13, marginBottom: 10 }}>{d}</div><span style={S.tag(G)}>{n}</span></div>
              ))}
            </div>
          </div>
        )}

        {sectTab === "femmes" && (
          <div>
            <div style={{ ...S.card, background: RD + "0a", borderColor: RD + "40", marginBottom: 20, display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ fontSize: 56 }}>👩🏾‍💼</div>
              <div><h3 style={{ ...S.h3, color: RD, margin: "0 0 6px" }}>Section Femmes ARM</h3><p style={{ color: MUT, margin: "0 0 10px", lineHeight: 1.6 }}>La femme malienne, moteur du développement. Autonomisation, droits et leadership féminin.</p><span style={S.tag(RD)}>850 femmes actives</span></div>
            </div>
            <div style={S.g3}>
              {[["⚖️", "Droits des femmes", "Sensibilisation et défense des droits fondamentaux"], ["🌾", "Agriculture", "Soutien aux femmes agricultrices maliennes"], ["💰", "Microfinance", "Accès au crédit et autonomie économique"], ["🏥", "Santé maternelle", "Programmes santé mère-enfant au Mali"], ["🗳️", "Leadership politique", "Femmes dans les instances de décision ARM"], ["✂️", "Formation pro", "Couture, cuisine, artisanat, informatique"]].map(([ic, t, d], i) => (
                <div key={i} style={S.card}><div style={{ fontSize: 32, marginBottom: 10 }}>{ic}</div><div style={{ fontWeight: 600, marginBottom: 4 }}>{t}</div><div style={{ color: MUT, fontSize: 13 }}>{d}</div></div>
              ))}
            </div>
          </div>
        )}

        {sectTab === "entreprise" && (
          <div style={S.g2}>
            <div style={S.card}>
              <h3 style={{ ...S.h3, color: GD }}>💼 Hub Entrepreneuriat ARM</h3>
              <p style={{ color: MUT, marginBottom: 18, lineHeight: 1.6, fontSize: 14 }}>L'ARM accompagne les entrepreneurs maliens dans la création et le développement de leurs projets économiques.</p>
              {[["🚀", "Incubateur", "Accompagnement 6 mois pour startups"], ["🤝", "Réseau investisseurs", "Connexion diaspora et investisseurs Mali"], ["📚", "Formation business", "Compta, marketing, management"], ["🛒", "Marché local", "Promotion des produits maliens"]].map(([ic, t, d], i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "12px 0", ...(i < 3 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <span style={{ fontSize: 24 }}>{ic}</span>
                  <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div><div style={{ color: MUT, fontSize: 13 }}>{d}</div></div>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={{ ...S.h3, color: GD }}>📊 Projets par région</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[{ n: "Bamako", v: 45 }, { n: "Sikasso", v: 28 }, { n: "Kayes", v: 19 }, { n: "Gao", v: 12 }]}>
                  <XAxis dataKey="n" stroke={MUT} tick={{ fill: MUT, fontSize: 12 }} />
                  <YAxis stroke={MUT} tick={{ fill: MUT, fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: CARD, border: `1px solid ${BRD}`, borderRadius: 8 }} />
                  <Bar dataKey="v" fill={GD} radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {sectTab === "sport" && (
          <div style={S.g3}>
            {[["⚽", "ARM Cup Football", "Tournoi inter-sections annuel", "12 équipes"], ["🏀", "Basketball", "Ligue féminine ARM Bamako", "6 équipes"], ["🏃", "Athlétisme", "Compétitions nationales", "80 athlètes"], ["🥋", "Arts martiaux", "Taekwondo et judo ARM", "4 clubs"], ["🏅", "Sport féminin", "Promotion sport pour les femmes", "200 sportives"], ["⭐", "Jeunes talents", "Détection et formation des talents", "5 académies"]].map(([ic, t, d, n], i) => (
              <div key={i} style={S.card}><div style={{ fontSize: 40, marginBottom: 10 }}>{ic}</div><div style={{ fontWeight: 600, marginBottom: 4 }}>{t}</div><div style={{ color: MUT, fontSize: 13, marginBottom: 10 }}>{d}</div><span style={S.tag(G)}>{n}</span></div>
            ))}
          </div>
        )}
      </div>
    ),

    archives: () => (
      <div>
        <h2 style={S.h2}>📁 Archives & Ressources ARM</h2>
        <div style={S.g2}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={S.card}>
              <h3 style={S.h3}>🎨 Kit Identité Visuelle</h3>
              {[["Logo ARM — Format SVG", "SVG", "12 Ko", G], ["Logo ARM — Fond blanc PNG", "PNG", "48 Ko", G], ["Logo ARM — Fond transparent PNG", "PNG", "38 Ko", G], ["Charte graphique complète", "PDF", "2.4 Mo", RD], ["Drapeaux ARM officiels", "ZIP", "5.1 Mo", GD], ["Templates réseaux sociaux", "ZIP", "8.7 Mo", GD]].map(([n, f, s, c], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", ...(i < 5 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <span style={{ ...S.tag(c), minWidth: 38, textAlign: "center" }}>{f}</span>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 500 }}>{n}</div><div style={{ fontSize: 12, color: MUT }}>{s}</div></div>
                  <button style={{ ...S.btn(SURF), padding: "5px 12px", fontSize: 13, border: `1px solid ${BRD}`, color: MUT }}>⬇️</button>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={S.h3}>📜 Documents officiels</h3>
              {[["Programme officiel ARM 2026", "Janv. 2026"], ["Statuts et règlement intérieur", "2024"], ["Rapport moral 2025", "Déc. 2025"], ["Rapport financier 2025", "Déc. 2025"], ["Manifeste fondateur ARM", "2020"]].map(([n, d], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", ...(i < 4 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <span style={{ ...S.tag(RD), minWidth: 38, textAlign: "center" }}>PDF</span>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 500 }}>{n}</div><div style={{ fontSize: 12, color: MUT }}>{d}</div></div>
                  <button style={{ ...S.btn(SURF), padding: "5px 12px", fontSize: 13, border: `1px solid ${BRD}`, color: MUT }}>⬇️</button>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={S.card}>
              <h3 style={S.h3}>🎬 Archives vidéo</h3>
              {[["Congrès fondateur ARM — 2020", "4 vidéos"], ["Assemblée générale 2024", "7 vidéos"], ["Tournée nationale 2025", "12 vidéos"], ["Discours & conférences", "28 vidéos"], ["Journal ARM TV — 2025", "52 épisodes"]].map(([n, c], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", ...(i < 4 ? { borderBottom: `1px solid ${BRD}` } : {}) }}>
                  <div><div style={{ fontSize: 14, fontWeight: 500 }}>🎬 {n}</div><div style={{ fontSize: 12, color: MUT }}>{c}</div></div>
                  <button style={{ ...S.btn(G, true), padding: "5px 14px", fontSize: 13 }}>Voir →</button>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={S.h3}>📸 Galerie photos</h3>
              <div style={S.g3}>
                {[["🏛️", "Bamako 2026"], ["🎓", "Jeunesse ARM"], ["👩🏾", "Section Femmes"], ["🗺️", "Tournée Mali"], ["📅", "Événements"], ["🎤", "Discours"]].map(([ic, l], i) => (
                  <div key={i} style={{ background: SURF, borderRadius: 10, height: 80, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer" }}>
                    <div style={{ fontSize: 28 }}>{ic}</div>
                    <div style={{ fontSize: 11, color: MUT }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:${CARD}}
        ::-webkit-scrollbar-thumb{background:${BRD};border-radius:3px}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
        select option{background:${CARD};color:${TXT}}
        input[type=number]{-moz-appearance:textfield}
        input[type=number]::-webkit-outer-spin-button,input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}
      `}</style>

      <nav style={S.nav}>
        <div style={S.navIn}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flexShrink: 0 }} onClick={() => go("home")}>
            <div style={{ display: "flex", width: 34, height: 22, borderRadius: 5, overflow: "hidden" }}>
              {[G, GD, RD].map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
            </div>
            <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: 1 }}>A.R.M</span>
          </div>
          <div style={S.navLinks}>
            {NAV.map(n => <button key={n.id} style={S.nb(page === n.id)} onClick={() => go(n.id)}>{n.icon} {n.label}</button>)}
          </div>
        </div>
      </nav>

      <main style={S.main}>
        {(PAGES[page] || PAGES.home)()}
      </main>

      <footer style={{ borderTop: `1px solid ${BRD}`, padding: "24px 20px", textAlign: "center", color: MUT, fontSize: 13 }}>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 8 }}>
          {[G, GD, RD].map((c, i) => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />)}
        </div>
        <strong style={{ color: TXT }}>ARM — Alliance pour le Rassemblement Malien</strong>
        <br />Fraternité · Liberté · Égalité · Bamako, Mali
      </footer>
    </div>
  );
}
