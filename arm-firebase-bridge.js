/* =============================================================
   ARM — Pont Firebase / localStorage
   Synchronise les données locales vers Firestore en temps réel
   Sans modifier le code existant du site
   ============================================================= */
(function () {
  'use strict';

  if (typeof firebase === 'undefined') return;

  var db = firebase.firestore();

  // Collections à synchroniser (clés localStorage → collections Firestore)
  var COLLECTIONS = {
    'arm_actualites': 'actualites',
    'actualites': 'actualites',
    'arm_adherents': 'adherents',
    'adherents': 'adherents',
    'arm_evenements': 'evenements',
    'evenements': 'evenements',
    'arm_dons': 'dons',
    'dons': 'dons',
    'arm_bureau': 'bureau',
    'bureau': 'bureau',
    'arm_messages': 'messages',
    'messages': 'messages',
    'arm_parametres': 'parametres',
    'parametres': 'parametres',
    'arm_medias': 'medias',
    'medias': 'medias',
    'arm_chat': 'chat',
    'chat': 'chat',
    'arm_newsletter': 'newsletter',
    'newsletter': 'newsletter'
  };

  /* ─────────────────────────────────────────
     1. INTERCEPTER localStorage.setItem
     Quand le site sauvegarde en local → aussi sauvegarder dans Firestore
  ───────────────────────────────────────── */
  var originalSetItem = localStorage.setItem.bind(localStorage);

  localStorage.setItem = function (key, value) {
    // Sauvegarde locale normale
    originalSetItem(key, value);

    // Si c'est une clé ARM → synchroniser avec Firestore
    var collection = COLLECTIONS[key];
    if (!collection) return;

    try {
      var data = JSON.parse(value);
      if (!Array.isArray(data)) data = [data];

      // Sauvegarde dans Firestore
      var batch = db.batch();
      data.forEach(function (item) {
        if (!item || !item.id) return;
        var ref = db.collection(collection).doc(String(item.id));
        batch.set(ref, Object.assign({}, item, {
          _synced_at: firebase.firestore.FieldValue.serverTimestamp()
        }), { merge: true });
      });

      batch.commit().catch(function (e) {
        console.warn('[ARM Bridge] Erreur sync:', collection, e.message);
      });
    } catch (e) {}
  };

  /* ─────────────────────────────────────────
     2. ÉCOUTER FIRESTORE EN TEMPS RÉEL
     Quand quelqu'un d'autre publie → mettre à jour localStorage
  ───────────────────────────────────────── */
  var listeners = {};

  Object.keys(COLLECTIONS).forEach(function (localKey) {
    var collection = COLLECTIONS[localKey];

    // Éviter les doublons (même collection, clés différentes)
    if (listeners[collection]) return;
    listeners[collection] = true;

    db.collection(collection)
      .orderBy('_synced_at', 'desc')
      .limit(100)
      .onSnapshot(function (snap) {
        if (snap.empty) return;

        var items = snap.docs.map(function (d) {
          var data = d.data();
          delete data._synced_at;
          return Object.assign({ id: d.id }, data);
        });

        // Mettre à jour localStorage sans déclencher notre intercepteur
        originalSetItem(localKey, JSON.stringify(items));
        originalSetItem(collection, JSON.stringify(items));

        // Notifier le site qu'il y a du nouveau contenu
        window.dispatchEvent(new CustomEvent('arm_firebase_update', {
          detail: { collection: collection, items: items }
        }));

        // Recharger les composants visuels si disponibles
        ARM_Bridge._rafraichir(collection, items);

      }, function (err) {
        console.warn('[ARM Bridge] Écoute échouée:', collection, err.message);
      });
  });

  /* ─────────────────────────────────────────
     3. MIGRATION INITIALE
     Données locales existantes → Firestore (une seule fois)
  ───────────────────────────────────────── */
  function migrerDonneesLocales() {
    var dejaMigre = localStorage.getItem('arm_firebase_migrated');
    if (dejaMigre) return;

    var migrationBatch = db.batch();
    var hasDonnees = false;

    Object.keys(COLLECTIONS).forEach(function (localKey) {
      var collection = COLLECTIONS[localKey];
      try {
        var raw = localStorage.getItem(localKey);
        if (!raw) return;
        var data = JSON.parse(raw);
        if (!Array.isArray(data) || data.length === 0) return;

        data.forEach(function (item) {
          if (!item || !item.id) return;
          var ref = db.collection(collection).doc(String(item.id));
          migrationBatch.set(ref, Object.assign({}, item, {
            _synced_at: firebase.firestore.FieldValue.serverTimestamp(),
            _migrated: true
          }), { merge: true });
          hasDonnees = true;
        });
      } catch (e) {}
    });

    if (!hasDonnees) {
      localStorage.setItem('arm_firebase_migrated', 'true');
      return;
    }

    migrationBatch.commit().then(function () {
      localStorage.setItem('arm_firebase_migrated', 'true');
      console.log('[ARM Bridge] ✅ Migration vers Firebase terminée.');
    }).catch(function (e) {
      console.warn('[ARM Bridge] Erreur migration:', e.message);
    });
  }

  /* ─────────────────────────────────────────
     4. RAFRAÎCHISSEMENT AUTOMATIQUE UI
  ───────────────────────────────────────── */
  var ARM_Bridge = {
    _rafraichir: function (collection, items) {
      // Tente de rafraîchir les éléments visibles sans recharger la page
      try {
        // Compteurs dans le header
        if (collection === 'adherents') {
          document.querySelectorAll('[data-count-adherents], .arm-count-adherents').forEach(function (el) {
            el.textContent = items.length;
          });
        }
        if (collection === 'actualites') {
          document.querySelectorAll('[data-count-actualites], .arm-count-actualites').forEach(function (el) {
            el.textContent = items.length;
          });
        }
        if (collection === 'evenements') {
          document.querySelectorAll('[data-count-evenements], .arm-count-evenements').forEach(function (el) {
            el.textContent = items.filter(function(e){ return new Date(e.date) >= new Date(); }).length;
          });
        }
        if (collection === 'dons') {
          var total = items.reduce(function(acc, d){ return acc + (Number(d.montant) || 0); }, 0);
          document.querySelectorAll('[data-count-dons], .arm-count-dons').forEach(function (el) {
            el.textContent = total.toLocaleString('fr-FR') + ' FCFA';
          });
        }
      } catch (e) {}
    }
  };

  /* ─────────────────────────────────────────
     DÉMARRAGE
  ───────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    // Attendre que Firebase soit prêt
    setTimeout(function () {
      migrerDonneesLocales();
      console.log('[ARM Bridge] ✅ Synchronisation Firebase activée. Les publications sont maintenant visibles partout dans le monde.');
    }, 1500);
  });

})();
