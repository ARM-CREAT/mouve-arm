# Application officielle ARM — Guide d'utilisation et de déploiement

**Alliance pour le Rassemblement Malien**
*Fraternité — Liberté — Égalité*

---

## 1. Contenu du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Application complète (interface publique + admin intégré) |
| `data.js` | Données géographiques du Mali (10 régions, cercles, communes) + programme officiel |
| `manifest.json` | Manifeste PWA (rend l'app installable) |
| `sw.js` | Service Worker (fonctionnement hors ligne) |
| `logo.svg` | Logo officiel ARM (drapeau malien stylisé) |
| `firebase-config.js` | Modèle d'intégration Firebase pour le mode multi-utilisateurs (à activer) |
| `GUIDE.md` | Ce document |

## Nouveautés ajoutées

- **Carte d'adhérent PDF** : chaque nouvel adhérent reçoit immédiatement sa carte officielle PDF téléchargeable, avec son numéro d'adhérent unique. L'administrateur peut aussi régénérer la carte de n'importe quel adhérent depuis le tableau de bord.
- **Newsletter** : formulaire d'inscription sur la page d'accueil + section dédiée dans l'admin pour gérer les abonnés et envoyer un email groupé.
- **Notifications navigateur** : section dédiée dans l'admin pour activer/tester les notifications push locales. Les visiteurs reçoivent une notification automatique à chaque nouvelle actualité ou événement publié (s'ils ont autorisé les notifications).
- **Bouton de partage** : icône flottante en bas à gauche → partage natif (Web Share API) ou partage explicite WhatsApp / Facebook / Twitter / Telegram / Email.
- **Impression** : tableau de bord adhérents, actualités, événements imprimables (mise en page sans menu/bandeaux).
- **Newsletter export CSV** : export des abonnés en CSV.

## 2. Démarrage rapide (test local)

Double-cliquez sur `index.html` — l'application s'ouvre dans votre navigateur. Tout fonctionne immédiatement (adhésion, dons, chat, médias, visio, etc.).

> ⚠️ Pour que la PWA soit *installable* (bouton « Installer ») et que le Service Worker (mode hors ligne) fonctionne, l'app doit être servie via **HTTPS** ou `localhost`. Le simple `file://` ne déclenche pas l'installation.

### Test sur localhost (Windows)
```bat
cd "C:\Users\bouad\OneDrive\Documents\Claude\Projects\ARM Alliance pour le Rassemblement Malien"
python -m http.server 8080
```
Puis ouvrez : <http://localhost:8080>

## 3. Connexion administrateur

- URL : ouvrez l'app et cliquez sur **🔐 Admin** dans le menu
- **Identifiant :** `bouadiakite`
- **Mot de passe :** `boua1985`

Depuis le tableau de bord, vous pouvez :

- modifier le titre et l'introduction de la page d'accueil
- publier/modifier le programme officiel ARM
- ajouter, modifier ou supprimer les membres du bureau exécutif
- publier des actualités (avec image et catégorie)
- programmer des événements (réunions, campagnes, mobilisations, urgences)
- ajouter des photos et vidéos (URL externes : YouTube, Vimeo, Imgur…)
- consulter et exporter la liste des adhérents (CSV)
- consulter et confirmer les dons reçus
- lire les messages du formulaire de contact
- modifier les paramètres (nom, devise, RIB, Mobile Money, adresse)
- changer le mot de passe administrateur
- exporter / restaurer toutes les données (JSON)

**Toute publication officielle apparaît immédiatement dans l'interface publique.**

## 4. Hébergement gratuit (mise en ligne réelle)

Pour que l'application soit accessible depuis n'importe quel appareil dans le monde :

### Option A — Netlify (recommandé, 100% gratuit)
1. Créez un compte sur <https://netlify.com>
2. Glissez-déposez le dossier complet sur la zone « Deploy »
3. Vous obtenez une URL HTTPS du type `https://arm-mali.netlify.app`
4. Optionnel : connectez votre nom de domaine personnalisé (ex. `arm-mali.org`)

### Option B — Vercel
Identique à Netlify, sur <https://vercel.com>

### Option C — GitHub Pages
1. Créez un dépôt GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans Settings → Pages

### Option D — Hébergement classique (cPanel, OVH…)
Uploadez tous les fichiers à la racine de votre hébergement web.

## 5. Application Android

L'application est une **PWA** (Progressive Web App). Sur Android :

1. Ouvrez l'URL publique dans **Chrome**
2. Menu ⋮ → **« Installer l'application »** ou **« Ajouter à l'écran d'accueil »**
3. L'icône ARM apparaît sur l'écran d'accueil comme une vraie app

Pour publier sur **Google Play Store** :
- Utilisez **PWABuilder** (<https://pwabuilder.com>) qui transforme la PWA en APK signé prêt pour le Play Store
- Ou enveloppez avec **Bubblewrap** (Trusted Web Activity)

Sur **iOS** : Safari → Partager → « Sur l'écran d'accueil ».

## 6. Activer les fonctions multi-utilisateurs en temps réel

L'application actuelle stocke les données **localement sur chaque appareil** (localStorage). Pour que :

- les adhérents s'enregistrent dans une base centrale
- le chat public soit partagé entre tous les visiteurs
- les actualités/événements publiés par l'admin soient visibles instantanément par tout le monde
- les dons soient agrégés sur un serveur central

…il faut un **backend**. Trois options gratuites :

### Solution 1 — Firebase (Google) — la plus simple
1. Créez un projet Firebase
2. Activez **Firestore** (base de données temps réel)
3. Activez **Authentication** (admin sécurisé)
4. Remplacez les fonctions `save()` / `load()` dans `index.html` par des appels Firestore

### Solution 2 — Supabase
Open source, alternative à Firebase. <https://supabase.com>

### Solution 3 — Backend Node.js + Socket.io
Pour le chat temps réel et les notifications push.

> Je peux générer ces intégrations sur demande — il suffit de me préciser quelle solution vous voulez utiliser.

## 7. Activer les paiements réels (Visa / Mastercard / Mobile Money)

L'interface de don est complète et enregistre la commande, mais pour traiter réellement les paiements il faut :

### Cartes bancaires
- **Stripe** (<https://stripe.com>) — international, Visa/MC
- **CinetPay** (<https://cinetpay.com>) — populaire en Afrique de l'Ouest
- **PayDunya** (<https://paydunya.com>) — Mali, Sénégal, Côte d'Ivoire

### Mobile Money Mali
- **Orange Money API** : contact partenariat opérateur
- **Moov Money API** : contact partenariat opérateur
- Ou via **CinetPay** qui agrège les deux

### BMS (Banque Malienne de Solidarité)
Le RIB est déjà affiché et téléchargeable en PDF. Les virements sont confirmés manuellement par l'admin dans le tableau de bord (bouton ✓ sur chaque don).

## 8. Sécurité — bonnes pratiques

- **Changez le mot de passe administrateur** dès la première connexion (Paramètres → Sécurité)
- En production, mettez en place une vraie authentification (Firebase Auth, Auth0…) — la version actuelle est suffisante pour un déploiement initial mais le mot de passe est stocké côté client
- Activez HTTPS (automatique sur Netlify/Vercel/GitHub Pages)
- Sauvegardez régulièrement vos données (Admin → Sauvegarde → Exporter JSON)

## 9. Vidéo conférence

La salle officielle ARM utilise **Jitsi Meet** (gratuit, chiffré, sans inscription).
Lien permanent : <https://meet.jit.si/ARM-Mali-Officiel>

L'administrateur peut changer le nom de la salle dans la section Visio.

## 10. Données géographiques

L'application contient l'ensemble des **régions, cercles et communes du Mali** (~700 communes), utilisées dans le formulaire d'adhésion pour identifier précisément la localisation de chaque militant. Cela permet de constituer une **base de données de mobilisation par quartier** comme demandé.

## 11. Contact et support

Pour toute évolution (intégration backend, paiements réels, publication Play Store, etc.), précisez la fonctionnalité souhaitée — l'application est conçue de façon modulaire pour faciliter les extensions.

---

**Devise du mouvement :** Fraternité — Liberté — Égalité
**Siège :** Bamako, Sebenikoro, rue 530, porte 245 — Mali
**RIB BMS :** ML10201001001875706501
**Mobile Money :** +223 77 80 77 56 (Orange / Moov)
