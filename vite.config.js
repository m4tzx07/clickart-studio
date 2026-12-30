import { defineConfig } from "vite";

// Vite answers 403 to any host that is not listed, which leaves the Lovable preview empty.
const previewHost = (process.env.LOVABLE_PREVIEW_HOST ?? "").replace(/^https?:\/\//, "").replace(/[:/].*$/, "");

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 8080,
    allowedHosts: [".lovable.app", ".lovableproject.com", ".lovable.dev", previewHost].filter(Boolean),
  },
});
