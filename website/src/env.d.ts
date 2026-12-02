/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_INDEXING?: "true" | "false";
  readonly PUBLIC_SITE_URL?: string;
}
