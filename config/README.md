# 📝 Configuration de l'Application

## 📋 Vue d'ensemble

Le fichier `app.config.ts` contient toutes les configurations personnalisables de l'application. Vous pouvez modifier ces valeurs pour adapter l'application à vos besoins sans toucher au code source.

---

## 🎯 Fichier de Configuration

**Emplacement** : `config/app.config.ts`

---

## 🔧 Paramètres Disponibles

### **1. Informations de l'Application**

#### **`name`** (string)
- **Description** : Nom de l'application affiché dans le header
- **Valeur par défaut** : `"Assistant d'Analyse"`
- **Exemple** :
  ```typescript
  name: "Mon Assistant IA"
  ```

#### **`subtitle`** (string)
- **Description** : Sous-titre affiché sous le nom de l'application
- **Valeur par défaut** : `"Propulsé par Gemini 2.5 Flash"`
- **Exemple** :
  ```typescript
  subtitle: "Analyse de données intelligente"
  ```

#### **`pageTitle`** (string)
- **Description** : Titre affiché dans l'onglet du navigateur
- **Valeur par défaut** : `"Gemini Google Sheet Analysis Assistant"`
- **Exemple** :
  ```typescript
  pageTitle: "Mon Assistant - Analyse de Données"
  ```

#### **`version`** (string)
- **Description** : Version de l'application
- **Valeur par défaut** : `"2.0.0"`
- **Exemple** :
  ```typescript
  version: "3.0.0"
  ```

---

### **2. Thème par Défaut**

#### **`defaultTheme`** ('light' | 'dark')
- **Description** : Thème par défaut au premier lancement
- **Valeur par défaut** : `"dark"`
- **Options** : `"light"` ou `"dark"`
- **Exemple** :
  ```typescript
  defaultTheme: "light"
  ```

---

### **3. Configuration Webhook**

#### **`webhook.defaultActive`** (boolean)
- **Description** : État d'activation par défaut du webhook
- **Valeur par défaut** : `false`
- **Exemple** :
  ```typescript
  webhook: {
    defaultActive: true,
    timeout: 30000,
  }
  ```

#### **`webhook.timeout`** (number)
- **Description** : Timeout du webhook en millisecondes
- **Valeur par défaut** : `30000` (30 secondes)
- **Exemple** :
  ```typescript
  webhook: {
    defaultActive: false,
    timeout: 60000, // 60 secondes
  }
  ```

---

### **4. Configuration du Chat**

#### **`chat.maxHistoryLength`** (number)
- **Description** : Nombre maximum de messages à conserver dans l'historique
- **Valeur par défaut** : `100`
- **Exemple** :
  ```typescript
  chat: {
    maxHistoryLength: 200,
    welcomeMessage: "Bonjour !",
  }
  ```

#### **`chat.welcomeMessage`** (string)
- **Description** : Message de bienvenue par défaut
- **Valeur par défaut** : `"Bonjour ! Je suis votre assistant d'analyse..."`
- **Exemple** :
  ```typescript
  chat: {
    maxHistoryLength: 100,
    welcomeMessage: "Bienvenue ! Comment puis-je vous aider ?",
  }
  ```

---

### **5. Configuration de l'Interface**

#### **`ui.sidebarWidth`** (number)
- **Description** : Largeur de la sidebar en pixels
- **Valeur par défaut** : `288` (72 * 4 = w-72 en Tailwind)
- **Exemple** :
  ```typescript
  ui: {
    sidebarWidth: 320,
    enableAnimations: true,
    showStatusIndicator: true,
  }
  ```

#### **`ui.enableAnimations`** (boolean)
- **Description** : Activer/désactiver les animations
- **Valeur par défaut** : `true`
- **Exemple** :
  ```typescript
  ui: {
    sidebarWidth: 288,
    enableAnimations: false, // Désactive les animations
    showStatusIndicator: true,
  }
  ```

#### **`ui.showStatusIndicator`** (boolean)
- **Description** : Afficher/masquer l'indicateur de statut (point vert)
- **Valeur par défaut** : `true`
- **Exemple** :
  ```typescript
  ui: {
    sidebarWidth: 288,
    enableAnimations: true,
    showStatusIndicator: false, // Masque le point vert
  }
  ```

---

### **6. Feature Flags**

Activez ou désactivez des fonctionnalités entières de l'application.

#### **`features.googleSheets`** (boolean)
- **Description** : Activer l'intégration Google Sheets
- **Valeur par défaut** : `true`

#### **`features.fileUpload`** (boolean)
- **Description** : Activer l'upload de fichiers (Excel, PDF, DOCX, images)
- **Valeur par défaut** : `true`

#### **`features.postgresql`** (boolean)
- **Description** : Activer l'intégration PostgreSQL
- **Valeur par défaut** : `true`

#### **`features.webhook`** (boolean)
- **Description** : Activer l'intégration webhook
- **Valeur par défaut** : `true`

#### **`features.authentication`** (boolean)
- **Description** : Activer l'authentification
- **Valeur par défaut** : `true`

#### **`features.oauth`** (boolean)
- **Description** : Activer OAuth (Google)
- **Valeur par défaut** : `true`

**Exemple** :
```typescript
features: {
  googleSheets: true,
  fileUpload: true,
  postgresql: false, // Désactive PostgreSQL
  webhook: true,
  authentication: true,
  oauth: false, // Désactive OAuth
}
```

---

### **7. Branding**

#### **`branding.primaryColor`** (object)
- **Description** : Couleur principale pour les gradients et accents
- **Format** : Classes Tailwind CSS
- **Valeur par défaut** :
  ```typescript
  primaryColor: {
    dark: "from-blue-400 via-blue-500 to-blue-600",
    light: "from-blue-600 via-blue-700 to-blue-800",
  }
  ```
- **Exemple** (couleur verte) :
  ```typescript
  primaryColor: {
    dark: "from-green-400 via-green-500 to-green-600",
    light: "from-green-600 via-green-700 to-green-800",
  }
  ```

#### **`branding.secondaryColor`** (object)
- **Description** : Couleur secondaire pour les boutons et highlights
- **Format** : Classes Tailwind CSS
- **Valeur par défaut** :
  ```typescript
  secondaryColor: {
    dark: "from-cyan-600 to-blue-600",
    light: "from-blue-500 to-purple-600",
  }
  ```
- **Exemple** (couleur orange) :
  ```typescript
  secondaryColor: {
    dark: "from-orange-500 to-red-600",
    light: "from-orange-600 to-red-700",
  }
  ```

#### **`branding.favicon`** (string)
- **Description** : Chemin du favicon (relatif au dossier public)
- **Valeur par défaut** : `"/vite.svg"`
- **Exemple** :
  ```typescript
  favicon: "/my-logo.png"
  ```

---

### **8. Liens**

#### **`links.documentation`** (string)
- **Description** : URL de la documentation
- **Valeur par défaut** : `"#"`

#### **`links.support`** (string)
- **Description** : URL du support
- **Valeur par défaut** : `"#"`

#### **`links.github`** (string)
- **Description** : URL du dépôt GitHub
- **Valeur par défaut** : `"#"`

**Exemple** :
```typescript
links: {
  documentation: "https://docs.example.com",
  support: "https://support.example.com",
  github: "https://github.com/username/repo",
}
```

---

## 📝 Exemples de Personnalisation

### **Exemple 1 : Changer le nom de l'application**

```typescript
export const appConfig = {
  name: "DataAnalyzer Pro",
  subtitle: "Analyse intelligente avec IA",
  pageTitle: "DataAnalyzer Pro - Analyse de Données",
  // ... reste de la config
};
```

**Résultat** :
- Header : "DataAnalyzer Pro"
- Sous-titre : "Analyse intelligente avec IA"
- Onglet navigateur : "DataAnalyzer Pro - Analyse de Données"

---

### **Exemple 2 : Thème clair par défaut**

```typescript
export const appConfig = {
  // ...
  defaultTheme: "light" as "light" | "dark",
  // ...
};
```

**Résultat** : L'application démarre en mode clair au lieu du mode sombre.

---

### **Exemple 3 : Désactiver l'indicateur de statut**

```typescript
export const appConfig = {
  // ...
  ui: {
    sidebarWidth: 288,
    enableAnimations: true,
    showStatusIndicator: false, // Masque le point vert
  },
  // ...
};
```

**Résultat** : Le point vert animé n'apparaît plus dans le header.

---

### **Exemple 4 : Couleurs personnalisées (violet/rose)**

```typescript
export const appConfig = {
  // ...
  branding: {
    primaryColor: {
      dark: "from-purple-400 via-pink-500 to-rose-600",
      light: "from-purple-600 via-pink-700 to-rose-800",
    },
    secondaryColor: {
      dark: "from-purple-600 to-pink-600",
      light: "from-purple-500 to-rose-600",
    },
    favicon: "/vite.svg",
  },
  // ...
};
```

**Résultat** : Tous les gradients utilisent des couleurs violet/rose au lieu de bleu.

---

## 🚀 Utilisation

### **1. Modifier la configuration**

Éditez le fichier `config/app.config.ts` :

```typescript
export const appConfig = {
  name: "Mon Application",
  subtitle: "Personnalisé",
  // ... autres paramètres
};
```

### **2. Redémarrer le serveur**

```bash
npm run dev
```

### **3. Vérifier les changements**

Ouvrez l'application dans votre navigateur et vérifiez que les modifications sont appliquées.

---

## ⚠️ Notes Importantes

1. **TypeScript** : Le fichier est en TypeScript, respectez les types définis
2. **Redémarrage requis** : Après modification, redémarrez le serveur de développement
3. **Classes Tailwind** : Pour les couleurs, utilisez des classes Tailwind CSS valides
4. **Sauvegarde** : Gardez une copie de votre configuration avant de faire des modifications importantes

---

## 🎉 Résultat

Avec ce système de configuration, vous pouvez :

- ✅ **Personnaliser le nom** de l'application
- ✅ **Changer les couleurs** du thème
- ✅ **Activer/désactiver** des fonctionnalités
- ✅ **Configurer** le comportement par défaut
- ✅ **Adapter** l'interface à vos besoins

**Sans toucher au code source !** 🚀

