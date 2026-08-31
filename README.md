# RSU Collecte – Application Mobile de Recensement

Application mobile React Native pour la collecte de données du **Recensement Statistique Urbain (RSU)** du Burkina Faso, développée par le ST/RSU.

---

## ⚠️ Revenir à l'état avant la refonte UI

Si vous souhaitez revenir à l'état de l'interface utilisateur **avant la refonte professionnelle**, exécutez la commande suivante :

```bash
git checkout f6e3b25fe5dd587c82ba8609bb983bbaa7aac38c
```

> Ce commit correspond à l'état exact de l'application avant toute modification UI/UX.  
> Pour revenir à la version actuelle (refonte) : `git checkout security`

---

## Description

RSU Collecte est une application Android utilisée par les enquêteurs du ST/RSU pour collecter des données socio-économiques sur les ménages dans le cadre du recensement statistique urbain. Elle fonctionne **hors ligne** (mode déconnecté) avec synchronisation différée vers le serveur central.

### Fonctionnalités principales
- Authentification sécurisée des enquêteurs
- Téléchargement des données de collecte depuis le serveur
- Navigation guidée à travers 8 sections d'enquête
- Capture photo du chef de ménage
- Scan QR code / lecture OCR pour les documents d'identité (WURI, CNIB)
- Stockage chiffré local (Realm avec AES-256)
- Envoi des données collectées vers le serveur
- Mode édition pour corriger les données saisies
- Gestion de l'inactivité (déconnexion automatique après 5 min)

---

## Architecture technique

| Composant | Technologie |
|-----------|-------------|
| Framework | React Native 0.71.1 + TypeScript |
| Navigation | React Navigation (Native Stack) |
| État global | React Context API |
| Base de données | Realm 11.4.0 (chiffré AES-256) |
| Stockage sécurisé | react-native-sensitive-info |
| HTTP | Axios (timeout 180s) |
| Icônes | React Native Vector Icons |
| UI Components | React Native Paper |

---

## Structure du projet

```
src/
├── api/           # Configuration Axios
├── assets/        # Ressources statiques
├── components/    # Composants réutilisables (sections, photo, etc.)
├── fonts/         # Polices Poppins
├── images/        # Logo RSU, images
├── navigations/   # Configuration React Navigation
├── theme/         # Système de design (couleurs, typographie, espacements)
├── utilities/     # Context, hooks, schémas Realm, crypto
└── views/         # Écrans principaux
    ├── auth/      # Connexion
    ├── Dashboard  # Accueil
    └── todo/      # Flux de collecte
```

---

## Installation & Développement

### Prérequis
- Node.js 18+
- React Native CLI
- Android SDK (API 29+)
- JDK 11

### Installation

```bash
# Cloner le dépôt
git clone https://gitlab.com/st-rsu/rsucollecte.git
cd rsucollecte

# Installer les dépendances
npm install

# Démarrer Metro
npm start

# Lancer sur Android
npm run android
```

### Build release APK

```bash
cd android
./gradlew assembleRelease
```

L'APK se trouve dans : `android/app/build/outputs/apk/release/app-release.apk`

---

## Sections de l'enquête

| N° | Section | Données collectées |
|----|---------|-------------------|
| 1 | Identification du ménage | GPS, localité, commune, province |
| 2 | Renseignements de contrôle | Enquêteur, contrôleur |
| 3 | Membres du ménage | Identité, photo chef, documents |
| 4 | Logement, eau et assainissement | Type logement, sources d'eau |
| 5 | Moyens d'existence | Agriculture, élevage, revenus |
| 6 | Possession de biens | Équipements ménagers, véhicules |
| 7 | Accès aux services sociaux | Santé, éducation, assurance |
| 8 | Généralités | Taille ménage, observations |

---

## Sécurité

- Base de données Realm chiffrée avec une clé 64 octets stockée dans `react-native-sensitive-info`
- Token JWT pour les appels API
- Timeout d'inactivité : 5 minutes (avertissement à 3 minutes)
- Credentials serveur obfusqués dans le code natif

---

## Auteurs

**ST/RSU – Secrétariat Technique du Recensement Statistique Urbain**  
Ministère chargé des Finances – Burkina Faso

---

## Support

Pour tout bug ou demande d'évolution, contacter l'équipe technique ST/RSU.
