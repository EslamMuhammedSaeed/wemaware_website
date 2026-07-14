/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL for the public Contact Us endpoint. */
  readonly VITE_CONTACT_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
