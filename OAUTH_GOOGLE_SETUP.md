# 🔐 Configuration OAuth 2.0 Google - Guide Complet

## 📋 Table des Matières

1. [Vue d'ensemble](#vue-densemble)
2. [Prérequis](#prérequis)
3. [Configuration Google Cloud Console](#configuration-google-cloud-console)
4. [Configuration de l'application](#configuration-de-lapplication)
5. [Fonctionnalités implémentées](#fonctionnalités-implémentées)
6. [Architecture](#architecture)
7. [Utilisation](#utilisation)
8. [Sécurité](#sécurité)
9. [Dépannage](#dépannage)

---

## 🎯 Vue d'ensemble

L'application dispose maintenant de **deux méthodes d'authentification** :

1. **🔵 Google OAuth 2.0** - Connexion avec compte Google
2. **🔐 Authentification Admin** - Identifiants admin (démo)

Les deux méthodes coexistent et offrent le même niveau d'accès aux paramètres de l'application.

---

## ✅ Prérequis

- Un compte Google
- Accès à [Google Cloud Console](https://console.cloud.google.com/)
- Node.js et npm installés
- L'application Assistant d'Analyse Gemini

---

## 🔧 Configuration Google Cloud Console

### Étape 1 : Créer un projet

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Cliquez sur **"Sélectionner un projet"** → **"Nouveau projet"**
3. Nommez votre projet (ex: "Assistant Analyse Gemini")
4. Cliquez sur **"Créer"**

### Étape 2 : Activer l'API Google+

1. Dans le menu, allez à **"API et services"** → **"Bibliothèque"**
2. Recherchez **"Google+ API"** ou **"Google Identity"**
3. Cliquez sur **"Activer"**

### Étape 3 : Configurer l'écran de consentement OAuth

1. Allez à **"API et services"** → **"Écran de consentement OAuth"**
2. Sélectionnez **"Externe"** (pour tester avec n'importe quel compte Google)
3. Cliquez sur **"Créer"**
4. Remplissez les informations requises :
   - **Nom de l'application** : Assistant d'Analyse Gemini
   - **E-mail d'assistance utilisateur** : Votre email
   - **Domaine de l'application** : (optionnel pour le développement)
   - **E-mail du développeur** : Votre email
5. Cliquez sur **"Enregistrer et continuer"**
6. **Portées** : Laissez par défaut, cliquez sur **"Enregistrer et continuer"**
7. **Utilisateurs test** : Ajoutez votre email Google pour tester
8. Cliquez sur **"Enregistrer et continuer"**

### Étape 4 : Créer les identifiants OAuth 2.0

1. Allez à **"API et services"** → **"Identifiants"**
2. Cliquez sur **"+ Créer des identifiants"** → **"ID client OAuth"**
3. Sélectionnez **"Application Web"**
4. Configurez :
   - **Nom** : Assistant Analyse Web Client
   - **Origines JavaScript autorisées** :
     ```
     http://localhost:3000
     http://localhost:5173
     http://127.0.0.1:3000
     http://127.0.0.1:5173
     ```
   - **URI de redirection autorisés** :
     ```
     http://localhost:3000
     http://localhost:5173
     http://127.0.0.1:3000
     http://127.0.0.1:5173
     ```

   **⚠️ IMPORTANT** : Si Google refuse `localhost`, utilisez `127.0.0.1` à la place :
   - ✅ `http://127.0.0.1:3000` au lieu de `http://localhost:3000`
   - ✅ `http://127.0.0.1:5173` au lieu de `http://localhost:5173`

5. Cliquez sur **"Créer"**
6. **IMPORTANT** : Copiez le **Client ID** (format : `123456789-abcdefg.apps.googleusercontent.com`)

---

## ⚙️ Configuration de l'application

### Étape 1 : Ajouter le Client ID

Ouvrez le fichier `.env` et ajoutez votre Client ID :

```env
# Google OAuth 2.0 Configuration
VITE_GOOGLE_CLIENT_ID=VOTRE_CLIENT_ID_ICI.apps.googleusercontent.com
```

**Exemple** :
```env
VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
```

### Étape 2 : Redémarrer le serveur

```bash
npm run dev
```

---

## ✨ Fonctionnalités implémentées

### 1. **Contexte d'authentification global** (`AuthContext`)

- Gestion centralisée de l'état d'authentification
- Support de deux types d'auth : `google` et `admin`
- Stockage sécurisé dans `sessionStorage`
- Expiration automatique après 1 heure

### 2. **Modal de connexion amélioré** (`AdminLoginModal`)

- **Formulaire admin** : Login/Password classique
- **Bouton Google** : "Se connecter avec Google"
- Séparateur "OU" entre les deux méthodes
- Gestion des erreurs pour chaque méthode
- Design adaptatif (dark/light theme)

### 3. **Profil utilisateur** (`UserProfile`)

- Avatar (photo Google ou initiale)
- Nom et email de l'utilisateur
- Badge indiquant le type d'auth (Google/Admin)
- Menu déroulant avec :
  - Informations détaillées
  - Bouton de déconnexion
  - Indicateur de session

### 4. **Intégration dans l'application**

- `GoogleOAuthProvider` wrapper global
- `AuthProvider` pour le contexte
- Affichage conditionnel du profil utilisateur
- Protection des paramètres (nécessite authentification)

---

## 🏗️ Architecture

### Structure des fichiers

```
src/
├── contexts/
│   └── AuthContext.tsx          # Contexte d'authentification
├── components/
│   ├── AdminLoginModal.tsx      # Modal de connexion (Google + Admin)
│   └── UserProfile.tsx          # Composant profil utilisateur
├── App.tsx                      # Wrapper avec providers
└── .env                         # Configuration (Client ID)
```

### Flux d'authentification

#### **Google OAuth**
```
1. Utilisateur clique sur "Se connecter avec Google"
2. Google affiche la popup de sélection de compte
3. Utilisateur sélectionne son compte et autorise
4. Google retourne un JWT credential
5. AuthContext décode le JWT et extrait les infos
6. Session créée (1h) et utilisateur connecté
7. Profil utilisateur affiché dans le header
```

#### **Admin**
```
1. Utilisateur entre login/password
2. AuthContext vérifie avec les variables d'env
3. Si valide, session créée (1h)
4. Profil utilisateur affiché dans le header
```

### Types d'authentification

```typescript
export type AuthType = 'google' | 'admin' | null;

export interface UserInfo {
  name: string;
  email: string;
  picture?: string;      // Photo de profil (Google uniquement)
  authType: AuthType;
}
```

---

## 🎨 Utilisation

### Connexion avec Google

1. Cliquez sur **⚙️ Paramètres**
2. Dans le modal, cliquez sur **"Se connecter avec Google"**
3. Sélectionnez votre compte Google
4. Autorisez l'application
5. ✅ Vous êtes connecté !

### Connexion Admin

1. Cliquez sur **⚙️ Paramètres**
2. Entrez les identifiants :
   - **Login** : `AdminDemo`
   - **Password** : `4dm1nD3m0`
3. Cliquez sur **"Se connecter"**
4. ✅ Vous êtes connecté !

### Déconnexion

1. Cliquez sur votre **avatar** dans le header
2. Cliquez sur **"Se déconnecter"**
3. ✅ Vous êtes déconnecté !

---

## 🔒 Sécurité

### Bonnes pratiques implémentées

✅ **JWT Décodage côté client** : Pas de secret exposé  
✅ **Session temporaire** : Expiration après 1 heure  
✅ **sessionStorage** : Données effacées à la fermeture du navigateur  
✅ **Validation des credentials** : Vérification stricte  
✅ **HTTPS recommandé** : Pour la production  
✅ **Client ID public** : Pas de secret dans le code  

### Points d'attention

⚠️ **Mode démo** : Les identifiants admin sont dans `.env` (ne pas utiliser en production)  
⚠️ **Client ID** : Ne pas commiter dans Git (utiliser `.env.local` en production)  
⚠️ **CORS** : Configurer correctement les origines autorisées dans Google Cloud Console  

---

## 🐛 Dépannage

### Problème : "Google OAuth Client ID not configured"

**Cause** : `VITE_GOOGLE_CLIENT_ID` n'est pas défini dans `.env`

**Solution** :
1. Vérifiez que `.env` contient `VITE_GOOGLE_CLIENT_ID=...`
2. Redémarrez le serveur : `npm run dev`

---

### Problème : "Google Cloud Console refuse localhost"

**Cause** : Google n'accepte pas toujours `localhost` comme origine

**Solution 1 : Utiliser 127.0.0.1**
1. Dans Google Cloud Console, utilisez `http://127.0.0.1:3000` au lieu de `http://localhost:3000`
2. Accédez à votre application via `http://127.0.0.1:3000` dans le navigateur

**Solution 2 : Utiliser un domaine local personnalisé**
1. Éditez le fichier hosts :
   - **Windows** : `C:\Windows\System32\drivers\etc\hosts`
   - **Mac/Linux** : `/etc/hosts`
2. Ajoutez cette ligne :
   ```
   127.0.0.1 monapp.local
   ```
3. Dans Google Cloud Console, ajoutez `http://monapp.local:3000`
4. Accédez à votre application via `http://monapp.local:3000`

**Solution 3 : Utiliser ngrok (pour tester en ligne)**
1. Installez ngrok : `npm install -g ngrok`
2. Lancez votre app : `npm run dev`
3. Dans un autre terminal : `ngrok http 3000`
4. Copiez l'URL HTTPS fournie (ex: `https://abc123.ngrok.io`)
5. Ajoutez cette URL dans Google Cloud Console
6. Accédez à votre app via l'URL ngrok

---

### Problème : "Échec de l'authentification Google"

**Cause** : Origines JavaScript non autorisées

**Solution** :
1. Allez dans Google Cloud Console → Identifiants
2. Éditez votre Client ID OAuth
3. Ajoutez les origines suivantes :
   ```
   http://127.0.0.1:3000
   http://127.0.0.1:5173
   ```
4. Sauvegardez et réessayez
5. Accédez à votre app via `http://127.0.0.1:3000` (pas `localhost`)

---

### Problème : "Popup bloquée"

**Cause** : Le navigateur bloque les popups

**Solution** :
1. Autorisez les popups pour `localhost`
2. Ou cliquez sur l'icône de popup bloquée dans la barre d'adresse

---

### Problème : "Session expirée"

**Cause** : La session dure 1 heure

**Solution** :
1. Reconnectez-vous avec Google ou Admin
2. La session sera renouvelée pour 1 heure

---

## 📊 Comparaison des méthodes

| Fonctionnalité | Google OAuth | Admin |
|----------------|--------------|-------|
| **Photo de profil** | ✅ Oui | ❌ Non (initiale) |
| **Email réel** | ✅ Oui | ❌ Non (demo) |
| **Configuration** | ⚙️ Client ID requis | ✅ Prêt à l'emploi |
| **Sécurité** | 🔒 Google gère | ⚠️ Démo uniquement |
| **Expérience** | 🎨 Moderne | 📝 Classique |
| **Durée session** | ⏱️ 1 heure | ⏱️ 1 heure |

---

## 🎉 Résultat final

Votre application dispose maintenant de :

- 🔵 **Connexion Google OAuth 2.0** moderne et sécurisée
- 🔐 **Connexion Admin** pour les tests et démos
- 👤 **Profil utilisateur** avec photo et informations
- 🔄 **Coexistence** des deux méthodes
- 🎨 **Design cohérent** avec le thème de l'application
- 🔒 **Sécurité** avec expiration de session

---

## 📚 Ressources

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [@react-oauth/google Documentation](https://www.npmjs.com/package/@react-oauth/google)
- [Google Cloud Console](https://console.cloud.google.com/)

---

**Profitez de votre Assistant d'Analyse Gemini avec authentification Google !** 🚀

