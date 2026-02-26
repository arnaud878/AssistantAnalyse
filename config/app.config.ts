/**
 * Application Configuration
 * 
 * This file contains all the configurable settings for the application.
 * Modify these values to customize the application name, branding, and other settings.
 */

export const appConfig = {
  /**
   * Application Name
   * Displayed in the header and throughout the application
   */
  name: "Assistant d'Analyse",

  /**
   * Application Subtitle/Description
   * Displayed below the main title in the header
   */
  subtitle: "Propulsé par Gemini 2.5 Flash",

  /**
   * Application Title (for browser tab)
   * Displayed in the browser tab/window title
   */
  pageTitle: "Gemini Google Sheet Analysis Assistant",

  /**
   * Application Version
   */
  version: "2.0.0",

  /**
   * Default Theme
   * Options: 'light' | 'dark'
   */
  defaultTheme: "dark" as "light" | "dark",

  /**
   * Webhook Configuration
   */
  webhook: {
    /**
     * Default webhook activation state
     */
    defaultActive: false,

    /**
     * Webhook timeout in milliseconds
     */
    timeout: 30000,
  },

  /**
   * Chat Configuration
   */
  chat: {
    /**
     * Maximum number of messages to keep in history
     */
    maxHistoryLength: 100,

    /**
     * Default welcome message
     */
    welcomeMessage: "Bonjour ! Je suis votre assistant d'analyse. Comment puis-je vous aider aujourd'hui ?",
  },

  /**
   * UI Configuration
   */
  ui: {
    /**
     * Sidebar width in pixels
     */
    sidebarWidth: 288, // 72 * 4 = 288px (w-72 in Tailwind)

    /**
     * Enable animations
     */
    enableAnimations: true,

    /**
     * Show status indicator (green dot)
     */
    showStatusIndicator: true,
  },

  /**
   * Feature Flags
   */
  features: {
    /**
     * Enable Google Sheets integration
     */
    googleSheets: true,

    /**
     * Enable file upload (Excel, PDF, DOCX, images)
     */
    fileUpload: true,

    /**
     * Enable PostgreSQL integration
     */
    postgresql: true,

    /**
     * Enable webhook integration
     */
    webhook: true,

    /**
     * Enable authentication
     */
    authentication: true,

    /**
     * Enable OAuth (Google)
     */
    oauth: true,
  },

  /**
   * Branding
   */
  branding: {
    /**
     * Primary color (used for gradients and accents)
     * Format: Tailwind color classes
     */
    primaryColor: {
      dark: "from-blue-400 via-blue-500 to-blue-600",
      light: "from-blue-600 via-blue-700 to-blue-800",
    },

    /**
     * Secondary color (used for buttons and highlights)
     */
    secondaryColor: {
      dark: "from-cyan-600 to-blue-600",
      light: "from-blue-500 to-purple-600",
    },

    /**
     * Favicon path (relative to public folder)
     */
    favicon: "/favicon.png",
  },

  /**
   * Links
   */
  links: {
    /**
     * Documentation URL
     */
    documentation: "#",

    /**
     * Support URL
     */
    support: "#",

    /**
     * GitHub repository URL
     */
    github: "#",
  },
};

export default appConfig;

