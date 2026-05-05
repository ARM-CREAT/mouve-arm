const firebaseConfig = {
  apiKey: "AIzaSyCdX0LlWQSt9SUMPJIej42dIWvYgjuCMtg",
  authDomain: "arm-mali.firebaseapp.com",
  projectId: "arm-mali",
  storageBucket: "arm-mali.firebasestorage.app",
  messagingSenderId: "699211532928",
  appId: "1:699211532928:web:d381982e5c67d0191fb465",
  measurementId: "G-8NLP92WFKB",
};

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, addDoc, onSnapshot, doc, setDoc,
  deleteDoc, updateDoc, getDoc, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Exporter pour les utiliser dans le reste de l'app
export { db, auth };

// Mapping des clés du state aux collections Firestore
const COLLS = {
  adh: 'adherents', actu: 'actualites', evt: 'evenements',
  dons: 'dons', msgs: 'messages', chat: 'chat',
  bureau: 'bureau', medias: 'medias', newsletter: 'newsletter'
};

// ---------- API CLOUD exposée à index.html ----------
window.CLOUD = {
  active: true, signedIn: false, user: null, db, auth,

  push: async (k, item) => {
    const coll = COLLS[k]; if (!coll) return;
    const clean = JSON.parse(JSON.stringify(item));
    delete clean._cid;
    try { return (await addDoc(collection(db, coll), clean)).id; }
    catch (e) { console.error('cloud.push', k, e); window.toast?.('⚠️ '+e.code); }
  },

  remove: async (k, _cid) => {
    const coll = COLLS[k]; if (!coll || !_cid) return;
    try { await deleteDoc(doc(db, coll, _cid)); }
    catch (e) { console.error('cloud.remove', k, e); }
  },

  update: async (k, _cid, patch) => {
    const coll = COLLS[k]; if (!coll || !_cid) return;
    try { await updateDoc(doc(db, coll, _cid), patch); }
    catch (e) { console.error('cloud.update', k, e); }
  },

  saveSettings: async (settings) => {
    try { await setDoc(doc(db, 'parametres', 'general'), settings, { merge: true }); }
    catch (e) { console.error('cloud.saveSettings', e); window.toast?.('⚠️ Connectez-vous comme admin'); }
  },

  login: async (email, pwd) => signInWithEmailAndPassword(auth, email, pwd),
  logout: async () => signOut(auth)
};

// ---------- Indicateur de connexion ----------
function indic(text, color='#14a44d') {
  let el = document.getElementById('cloudIndic');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cloudIndic';
    el.style.cssText = 'position:fixed;top:6px;right:6px;color:#fff;padding:4px 10px;border-radius:6px;font-size:11px;z-index:1000;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,.2);font-family:sans-serif;cursor:pointer';
    el.title = 'Cloud Firebase actif';
    document.body.appendChild(el);
  }
  el.style.background = color; el.textContent = text;
}

// ---------- Attente que index.html soit chargé ----------
function whenReady(fn) {
  if (window.state && window.renderAll && window.val) fn();
  else setTimeout(() => whenReady(fn), 50);
}

whenReady(() => {
  indic('☁️ Cloud connecté');

  // ---------- Écoute temps réel des collections ----------
  // On garde les défauts locaux (bureau, etc.) tant que le cloud est vide
  // ET qu'on n'a jamais reçu de données. Une fois des données reçues, on
  // accepte les vides ultérieurs (= l'admin a tout supprimé volontairement).
  const seenNonEmpty = {};
  Object.entries(COLLS).forEach(([k, coll]) => {
    onSnapshot(collection(db, coll), snap => {
      const arr = [];
      snap.forEach(d => arr.push({ ...d.data(), _cid: d.id }));
      if (k === 'chat') arr.sort((a, b) => (a.t || 0) - (b.t || 0));
      else arr.sort((a, b) => (b.date || 0) - (a.date || 0));
      if (arr.length > 0) seenNonEmpty[k] = true;
      // Première utilisation : si le cloud est vide ET qu'on a des défauts locaux
      // (cas du bureau), on conserve les défauts au lieu de les effacer.
      if (arr.length === 0 && !seenNonEmpty[k] && k === 'bureau' && (window.state.bureau || []).length > 0) {
        return;
      }
      window.state[k] = arr;
      window.renderAll();
    }, e => console.warn('listen', k, e));
  });

  // Paramètres globaux (cfg + programme)
  onSnapshot(doc(db, 'parametres', 'general'), snap => {
    const d = snap.data(); if (!d) return;
    if (d.cfg) Object.assign(window.state.cfg, d.cfg);
    if (typeof d.programme === 'string') window.state.programme = d.programme;
    window.renderAll();
  });

  // ---------- Auto-initialisation cloud à la première connexion admin ----------
  async function seedCloudIfFirstTime() {
    try {
      const parRef = doc(db, 'parametres', 'general');
      const parSnap = await getDoc(parRef);
      if (parSnap.exists()) return; // déjà initialisé

      // Première fois : pousser bureau + programme + cfg locaux vers le cloud
      window.toast?.('🌱 Initialisation du cloud avec les données locales…');

      // Bureau (vérifie si vide côté cloud)
      const bureauSnap = await getDocs(collection(db, 'bureau'));
      if (bureauSnap.empty && (window.state.bureau || []).length > 0) {
        for (const m of window.state.bureau) {
          const clean = { ...m }; delete clean._cid;
          await addDoc(collection(db, 'bureau'), clean);
        }
      }

      // Settings + programme
      await setDoc(parRef, {
        cfg: window.state.cfg || {},
        programme: window.state.programme || '',
        seededAt: Date.now()
      }, { merge: true });

      window.toast?.('✓ Cloud initialisé. Toutes les futures publications seront synchronisées.');
    } catch (e) {
      console.warn('seed', e);
    }
  }

  // ---------- Synchronisation auth ----------
  onAuthStateChanged(auth, user => {
    window.CLOUD.signedIn = !!user;
    window.CLOUD.user = user;
    if (user) {
      window.state.auth.logged = true;
      indic('☁️ Admin · '+(user.email||'').split('@')[0], '#0a3d1f');
      const dash = document.getElementById('adminDash');
      const login = document.getElementById('adminLogin');
      if (dash && login && document.getElementById('page-admin').classList.contains('active')) {
        login.style.display = 'none'; dash.style.display = 'block';
        window.showDash?.();
      }
      // Initialiser le cloud si c'est la 1ʳᵉ fois
      seedCloudIfFirstTime();
    } else {
      window.state.auth.logged = false;
      indic('☁️ Cloud connecté');
    }
  });

  // ---------- Adapter le formulaire de login (email Firebase) ----------
  const u = document.getElementById('admUser');
  if (u) {
    u.type = 'email'; u.placeholder = 'votre@email.firebase';
    const lab = u.previousElementSibling; if (lab) lab.textContent = 'Email administrateur';
  }

  // =============================================================
  // MONKEY-PATCH des fonctions CRUD pour pousser vers le cloud
  // =============================================================
  const orig = {};

  // ---- AJOUTS ----
  function wrapAdd(name, key) {
    if (!window[name]) return;
    orig[name] = window[name];
    window[name] = function (...args) {
      const before = (window.state[key] || []).length;
      const r = orig[name].apply(this, args);
      const after = (window.state[key] || []).length;
      if (after > before) {
        const item = window.state[key][after - 1];
        window.CLOUD.push(key, item);
      }
      return r;
    };
  }
  wrapAdd('soumettreAdhesion', 'adh');
  wrapAdd('procederDon', 'dons');
  wrapAdd('envoyerContact', 'msgs');
  wrapAdd('envoyerMsg', 'chat');
  wrapAdd('sInscrireNL', 'newsletter');
  wrapAdd('publierActu', 'actu');
  wrapAdd('publierEvt', 'evt');
  wrapAdd('ajouterMedia', 'medias');

  // ---- BUREAU (ajout ou modification) ----
  if (window.ajouterMembre) {
    orig.ajouterMembre = window.ajouterMembre;
    window.ajouterMembre = function () {
      const before = window.state.bureau.length;
      const formNom = window.val('mNom');
      const formFonc = window.val('mFonc');
      // Cherche s'il existe déjà un membre avec ce nom+fonction (édition)
      const existing = window.state.bureau.find(x => x.nom === formNom && x.fonc === formFonc);
      orig.ajouterMembre.apply(this);
      const after = window.state.bureau.length;
      if (after > before) {
        // Ajout
        window.CLOUD.push('bureau', window.state.bureau[after - 1]);
      } else if (existing && existing._cid) {
        // Modification d'un membre existant déjà cloud-sync
        const updated = window.state.bureau.find(x => x.nom === formNom && x.fonc === formFonc);
        if (updated) {
          const clean = { ...updated }; delete clean._cid;
          window.CLOUD.update('bureau', existing._cid, clean);
        }
      }
    };
  }

  // ---- SUPPRESSIONS ----
  function wrapDel(name, key, finder) {
    if (!window[name]) return;
    orig[name] = window[name];
    window[name] = function (id) {
      const item = finder(id);
      const r = orig[name].apply(this, [id]);
      if (item && item._cid) window.CLOUD.remove(key, item._cid);
      return r;
    };
  }
  wrapDel('suppActu',   'actu',   id => window.state.actu.find(x => x.id === id));
  wrapDel('suppEvt',    'evt',    id => window.state.evt.find(x => x.id === id));
  wrapDel('suppMedia',  'medias', id => window.state.medias.find(x => x.id === id));
  wrapDel('suppMembre', 'bureau', id => window.state.bureau.find(x => x.id === id));

  if (window.suppAdh) {
    orig.suppAdh = window.suppAdh;
    window.suppAdh = function (num) {
      const item = window.state.adh.find(x => x.num === num);
      orig.suppAdh.apply(this, [num]);
      if (item && item._cid) window.CLOUD.remove('adh', item._cid);
    };
  }
  if (window.suppNL) {
    orig.suppNL = window.suppNL;
    window.suppNL = function (i) {
      const item = window.state.newsletter[i];
      orig.suppNL.apply(this, [i]);
      if (item && item._cid) window.CLOUD.remove('newsletter', item._cid);
    };
  }

  // ---- MISES À JOUR ----
  if (window.confirmerDon) {
    orig.confirmerDon = window.confirmerDon;
    window.confirmerDon = function (i) {
      const item = window.state.dons[i];
      orig.confirmerDon.apply(this, [i]);
      if (item && item._cid) window.CLOUD.update('dons', item._cid, { statut: 'Confirmé' });
    };
  }
  if (window.lireMsg) {
    orig.lireMsg = window.lireMsg;
    window.lireMsg = function (i) {
      const item = window.state.msgs[i];
      orig.lireMsg.apply(this, [i]);
      if (item && item._cid) window.CLOUD.update('msgs', item._cid, { lu: true });
    };
  }

  // ---- PARAMÈTRES (cfg, programme) ----
  ['saveAccueil', 'saveProg', 'saveParam'].forEach(fn => {
    if (!window[fn]) return;
    orig[fn] = window[fn];
    window[fn] = function () {
      orig[fn].apply(this);
      window.CLOUD.saveSettings({
        cfg: window.state.cfg,
        programme: window.state.programme
      });
    };
  });

  // ---- AUTHENTIFICATION via Firebase Auth ----
  if (window.loginAdmin) {
    orig.loginAdmin = window.loginAdmin;
    window.loginAdmin = async function () {
      const u = window.val('admUser');
      const p = window.val('admPass');
      const email = u.includes('@') ? u : (u + '@arm-mali.org');
      try {
        await window.CLOUD.login(email, p);
        // L'observateur onAuthStateChanged ouvrira le tableau de bord
      } catch (e) {
        const err = document.getElementById('admErr');
        if (err) {
          err.style.display = 'block';
          err.textContent = '❌ ' + (e.code === 'auth/invalid-credential' ? 'Email ou mot de passe incorrect.' : (e.message || e.code));
        }
      }
    };
  }
  if (window.logoutAdmin) {
    orig.logoutAdmin = window.logoutAdmin;
    window.logoutAdmin = async function () {
      try { await window.CLOUD.logout(); } catch (e) {}
      orig.logoutAdmin.apply(this);
    };
  }

  console.log('🔥 Firebase ARM intégré — sync temps réel + auth Firebase activés.');
});
