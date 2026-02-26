/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_KEY: string
  readonly VITE_ADMIN_LOGIN: string
  readonly VITE_ADMIN_PASSWORD: string
  readonly VITE_WEBHOOK_URL?: string
  readonly VITE_WEBHOOK_HEADER_NAME?: string
  readonly VITE_WEBHOOK_HEADER_VALUE?: string
  readonly VITE_GOOGLE_CLIENT_ID?: string
  // add more env variables here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

