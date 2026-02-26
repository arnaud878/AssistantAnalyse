/**
 * Messages Configuration
 * 
 * Centralized configuration for all user-facing text, messages, labels, and strings
 * used throughout the application.
 */

export const messagesConfig = {
  /**
   * Greeting Detection
   */
  greetings: {
    // List of simple greetings to detect (French and English)
    keywords: [
      'bonjour',
      'bonsoir',
      'salut',
      'coucou',
      'hello',
      'hi',
      'hey',
      'yo',
      'bonne journée',
      'bonne soirée',
      'bon matin',
      'good morning',
      'good afternoon',
      'good evening',
      'good day',
      'ça va',
      'ca va',
      'comment ça va',
      'comment ca va',
      'comment vas-tu',
      'comment allez-vous',
      'how are you',
      'how do you do',
      'whats up',
      "what's up",
      'sup',
    ],

    // Greeting response variants
    responses: [
      {
        title: "👋 Bonjour !",
        message: "Ravi de vous voir ! Comment puis-je vous aider aujourd'hui ?",
        suggestions: [
          "📊 Analyser des données",
          "💡 Poser une question",
          "🔍 Explorer des informations",
          "❓ Voir l'aide"
        ]
      },
      {
        title: "🌟 Salut !",
        message: "Content de vous retrouver ! Que puis-je faire pour vous ?",
        suggestions: [
          "💬 Discuter avec l'assistant",
          "📈 Obtenir des analyses",
          "🤖 Utiliser l'IA",
          "⚙️ Configurer les paramètres"
        ]
      },
      {
        title: "✨ Hello !",
        message: "Bienvenue ! Je suis là pour vous assister.",
        suggestions: [
          "🎯 Commencer une analyse",
          "💡 Poser vos questions",
          "🔗 Configurer un webhook",
          "📚 Consulter la documentation"
        ]
      }
    ],

    // Footer message for greeting responses
    footer: "💬 Posez-moi n'importe quelle question pour commencer !",

    // Label for suggestions section
    suggestionsLabel: "Suggestions :"
  },

  /**
   * Webhook Error Messages
   */
  webhookErrors: {
    serviceUnavailable: {
      icon: "🔌",
      title: "Service temporairement indisponible",
      message: "La base de données est inaccessible pour le moment. Notre équipe technique a été notifiée et travaille à résoudre ce problème.",
      footer: "Veuillez nous excuser pour ce désagrément. Merci de réessayer dans quelques instants."
    },
    invalidResponse: {
      icon: "⚠️",
      title: "Réponse invalide du service",
      message: "Le service a renvoyé une réponse dans un format inattendu. Notre équipe technique a été notifiée.",
      footer: "Veuillez nous excuser pour ce désagrément. Merci de réessayer dans quelques instants."
    },
    emptyResponse: {
      icon: "💬",
      title: "Aucune réponse disponible",
      message: "Le service n'a pas pu générer de réponse pour votre demande. Cela peut être dû à une surcharge temporaire ou à un problème de connexion.",
      footer: "Veuillez nous excuser pour ce désagrément. Merci de reformuler votre question ou de réessayer dans quelques instants."
    },
    connectionError: {
      icon: "🌐",
      title: "Problème de connexion",
      message: "Impossible de se connecter au service. Cela peut être dû à un problème de réseau ou à une maintenance en cours.",
      footer: "Veuillez nous excuser pour ce désagrément. Merci de vérifier votre connexion internet et de réessayer."
    }
  },

  /**
   * Chat Interface
   */
  chat: {
    placeholders: {
      apiNotConfigured: "La clé API n'est pas configurée. Le chat est désactivé.",
      default: "Posez une question sur vos données..."
    },
    buttons: {
      send: "Envoyer",
      stop: "Arrêter",
      dataSource: "Sources de données",
      exportPdf: "Exporter en PDF"
    },
    loading: {
      thinking: "Réflexion en cours...",
      processing: "Traitement...",
      analyzing: "L'analyse est en cours..."
    },
    emptyState: {
      title: "Aucun message",
      message: "Commencez une conversation en posant une question ou en téléversant des données."
    }
  },

  /**
   * Data Source Input
   */
  dataSource: {
    fileUpload: {
      title: "Téléverser des fichiers",
      dragDrop: "ou glissez-déposez",
      supportedFormats: "CSV, Excel, PDF, Word, Images, etc.",
      webhookNote: "💡 Les fichiers seront envoyés comme contexte au webhook",
      processing: "Traitement...",
      ocrProcessing: "Extraction du texte de l'image en cours...",
      error: "Erreur lors du traitement du fichier"
    },
    googleSheets: {
      title: "Google Sheets",
      connect: "Se connecter avec Google",
      disconnect: "Déconnecter",
      sync: "Sync",
      syncing: "Sync...",
      placeholder: "Coller l'URL de la Google Sheet...",
      connected: "Connecté",
      initializing: "Initialisation...",
      help: "Aide"
    },
    tabs: {
      upload: "📁 Upload",
      googleSheets: "📊 Google Sheets"
    }
  },

  /**
   * Admin Settings Modal
   */
  adminSettings: {
    title: "⚙️ Paramètres Administrateur",
    sections: {
      theme: {
        title: "🎨 Thème",
        light: "☀️ Clair",
        dark: "🌙 Sombre"
      },
      webhook: {
        title: "🔗 Configuration Webhook",
        urlLabel: "URL du Webhook",
        urlPlaceholder: "https://votre-webhook.com/endpoint",
        activeLabel: "Activer le webhook",
        headerNameLabel: "Nom du header personnalisé (optionnel)",
        headerNamePlaceholder: "X-API-Key",
        headerValueLabel: "Valeur du header",
        headerValuePlaceholder: "votre-clé-api",
        envNote: "ℹ️ Note : Un webhook est configuré dans le fichier .env et sera utilisé en priorité",
        successAlert: "Webhook activé avec succès !"
      }
    },
    buttons: {
      save: "💾 Enregistrer",
      cancel: "Annuler"
    }
  },

  /**
   * Admin Login Modal
   */
  adminLogin: {
    title: "🔐 Connexion Administrateur",
    passwordLabel: "Mot de passe",
    passwordPlaceholder: "Entrez le mot de passe admin",
    buttons: {
      login: "🔓 Se connecter",
      cancel: "Annuler"
    },
    errors: {
      incorrectPassword: "Mot de passe incorrect"
    }
  },

  /**
   * History Sidebar
   */
  historySidebar: {
    title: "💬 Historique",
    newChat: "➕ Nouvelle conversation",
    emptyState: "Aucune conversation",
    deleteConfirm: "Êtes-vous sûr de vouloir supprimer cette conversation ?",
    buttons: {
      delete: "Supprimer",
      close: "Fermer"
    }
  },

  /**
   * Header
   */
  header: {
    buttons: {
      history: "Historique",
      help: "Aide",
      settings: "Paramètres",
      theme: "Changer de thème"
    },
    statusIndicator: {
      online: "En ligne",
      offline: "Hors ligne"
    }
  },

  /**
   * Help Page
   */
  helpPage: {
    title: "📚 Aide",
    backButton: "← Retour",
    sections: {
      introduction: {
        title: "Introduction",
        content: "Bienvenue dans l'assistant d'analyse de données."
      },
      features: {
        title: "Fonctionnalités principales",
        items: [
          {
            icon: "📊",
            title: "Google Sheets",
            description: "Connectez vos feuilles de calcul Google"
          },
          {
            icon: "📁",
            title: "Upload de fichiers",
            description: "Téléversez vos fichiers Excel, PDF, CSV"
          },
          {
            icon: "🔗",
            title: "Webhook",
            description: "Intégrez avec vos services externes"
          },
          {
            icon: "🤖",
            title: "IA",
            description: "Analyse intelligente avec Gemini"
          }
        ]
      },
      usage: {
        title: "Guide d'utilisation",
        steps: [
          {
            number: 1,
            title: "Connectez vos données",
            description: "Téléversez un fichier ou connectez une Google Sheet"
          },
          {
            number: 2,
            title: "Posez vos questions",
            description: "Interrogez vos données en langage naturel"
          },
          {
            number: 3,
            title: "Analysez les résultats",
            description: "Obtenez des réponses et des visualisations"
          },
          {
            number: 4,
            title: "Exportez",
            description: "Exportez vos résultats en PDF"
          }
        ]
      },
      support: {
        title: "Support",
        documentation: "📖 Documentation",
        contact: "📧 Contacter le support",
        github: "💻 GitHub"
      }
    }
  },

  /**
   * Common UI Elements
   */
  common: {
    buttons: {
      ok: "OK",
      cancel: "Annuler",
      save: "Enregistrer",
      delete: "Supprimer",
      close: "Fermer",
      back: "Retour",
      next: "Suivant",
      previous: "Précédent",
      confirm: "Confirmer",
      edit: "Modifier",
      add: "Ajouter",
      remove: "Retirer"
    },
    status: {
      loading: "Chargement...",
      saving: "Enregistrement...",
      success: "Succès !",
      error: "Erreur",
      warning: "Attention",
      info: "Information"
    },
    validation: {
      required: "Ce champ est requis",
      invalidEmail: "Email invalide",
      invalidUrl: "URL invalide",
      tooShort: "Trop court",
      tooLong: "Trop long"
    }
  },

  /**
   * Console Warnings
   */
  console: {
    googleOAuthNotConfigured: "Google OAuth Client ID not configured. Google login will not be available.",
    webhookError: "Webhook error:",
    webhookEmptyResponse: "Webhook returned empty response",
    webhookRequestFailed: "Webhook request failed:",
    jsonParseError: "Error parsing webhook JSON response:"
  }
};

export default messagesConfig;

