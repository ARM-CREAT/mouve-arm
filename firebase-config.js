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
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, updatePassword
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
    catch (e) {
      console.error('cloud.push', k, e);
      const msg = e && e.code === 'permission-denied' ? '⚠️ Non enregistré dans le cloud : connectez-vous en administrateur'
        : (e && /size|exceeds|too large/i.test(e.message || '') ? '⚠️ Fichier trop lourd pour le cloud : utilisez un lien vidéo' : '⚠️ Cloud : ' + ((e && e.code) || 'erreur'));
      if (window.toast) window.toast(msg);
    }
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

  // Connexion cloud avec le seul mot de passe : essaie l'email retenu puis les emails admin connus
  loginPwd: async (pwd) => {
    if (auth.currentUser) return true;
    let saved = '';
    try { saved = localStorage.getItem('arm_fb_email') || ''; } catch (e) {}
    const list = [saved, 'admin@arm-mali.org', 'bouadiakite@arm-mali.org', 'bouadiakite@gmail.com']
      .filter((x, i, a) => x && a.indexOf(x) === i);
    for (const email of list) {
      try {
        await signInWithEmailAndPassword(auth, email, pwd);
        try { localStorage.setItem('arm_fb_email', email); } catch (e) {}
        return true;
      } catch (e) {
        if (e && e.code === 'auth/too-many-requests') break;
      }
    }
    if (window.toast) window.toast('⚠️ Connecté, mais le cloud refuse ce mot de passe : vos publications risquent de ne pas être enregistrées. Voir Firebase → Authentication.');
    return false;
  },
  changePwd: async (pwd) => {
    if (!auth.currentUser) return;
    try { await updatePassword(auth.currentUser, pwd); }
    catch (e) { if (window.toast) window.toast('⚠️ Mot de passe du cloud non changé : déconnectez-vous, reconnectez-vous puis réessayez'); }
  },
  logout: async () => signOut(auth)
};

// ---------- Indicateur de connexion (MASQUÉ à la demande) ----------
// La synchronisation cloud reste totalement active en arrière-plan ;
// seule la petite étiquette visuelle "☁️ Cloud connecté" est désormais cachée.
function indic(text, color) {
  return; // ne rien afficher
}

// ---------- Attente que index.html soit chargé ----------
function whenReady(fn) {
  if (window.state && window.renderAll && window.val) fn();
  else setTimeout(() => whenReady(fn), 50);
}

whenReady(() => {
  indic('☁️ Cloud connecté');

  // ---------- Écoute temps réel des collections ----------
  const seenNonEmpty = {};
  const retried = {};
  Object.entries(COLLS).forEach(([k, coll]) => {
    onSnapshot(collection(db, coll), snap => {
      const arr = [];
      snap.forEach(d => arr.push({ ...d.data(), _cid: d.id }));
      if (k === 'chat') arr.sort((a, b) => (a.t || 0) - (b.t || 0));
      else arr.sort((a, b) => (b.date || 0) - (a.date || 0));
      if (arr.length > 0) seenNonEmpty[k] = true;
      if (arr.length === 0 && !seenNonEmpty[k] && k === 'bureau' && (window.state.bureau || []).length > 0) {
        return;
      }
      // Ne jamais effacer une publication locale pas encore arrivée dans le cloud :
      // on la garde affichée et on la renvoie (une fois) si l'admin est connecté.
      if (k === 'actu' || k === 'evt' || k === 'medias') {
        const ids = {};
        arr.forEach(x => { if (x && x.id) ids[x.id] = true; });
        const pending = (window.state[k] || []).filter(x => x && !x._cid && x.id && !ids[x.id]);
        pending.forEach(x => {
          arr.push(x);
          if (window.CLOUD.signedIn && !retried[k + x.id]) { retried[k + x.id] = true; window.CLOUD.push(k, x); }
        });
        arr.sort((a, b) => (b.date || 0) - (a.date || 0));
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

      window.toast?.('🌱 Initialisation du cloud avec les données locales…');

      const bureauSnap = await getDocs(collection(db, 'bureau'));
      if (bureauSnap.empty && (window.state.bureau || []).length > 0) {
        for (const m of window.state.bureau) {
          const clean = { ...m }; delete clean._cid;
          await addDoc(collection(db, 'bureau'), clean);
        }
      }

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
  let hadUser = false;
  onAuthStateChanged(auth, user => {
    if (user) hadUser = true;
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
      seedCloudIfFirstTime();
      ['actu', 'evt', 'medias'].forEach(k => {
        (window.state[k] || []).forEach(x => {
          if (x && !x._cid && x.id && !retried[k + x.id]) { retried[k + x.id] = true; window.CLOUD.push(k, x); }
        });
      });
      if (window.renderAll) window.renderAll();
    } else {
      // Ne déconnecte l'admin que s'il était connecté au cloud puis s'en est déconnecté
      if (hadUser) window.state.auth.logged = false;
      indic('☁️ Cloud connecté');
      if (window.renderAll) window.renderAll();
    }
  });


  // =============================================================
  // MONKEY-PATCH des fonctions CRUD pour pousser vers le cloud
  // =============================================================
  const orig = {};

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

  if (window.ajouterMembre) {
    orig.ajouterMembre = window.ajouterMembre;
    window.ajouterMembre = function () {
      const before = window.state.bureau.length;
      const formNom = window.val('mNom');
      const formFonc = window.val('mFonc');
      const existing = window.state.bureau.find(x => x.nom === formNom && x.fonc === formFonc);
      orig.ajouterMembre.apply(this);
      const after = window.state.bureau.length;
      if (after > before) {
        window.CLOUD.push('bureau', window.state.bureau[after - 1]);
      } else if (existing && existing._cid) {
        const updated = window.state.bureau.find(x => x.nom === formNom && x.fonc === formFonc);
        if (updated) {
          const clean = { ...updated }; delete clean._cid;
          window.CLOUD.update('bureau', existing._cid, clean);
        }
      }
    };
  }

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

  if (window.logoutAdmin) {
    orig.logoutAdmin = window.logoutAdmin;
    window.logoutAdmin = async function () {
      try { await window.CLOUD.logout(); } catch (e) {}
      orig.logoutAdmin.apply(this);
    };
  }

  console.log('🔥 Firebase ARM intégré — sync temps réel + auth Firebase activés.');
});
