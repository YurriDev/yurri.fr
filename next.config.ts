import type { NextConfig } from "next";

// Export statique : le dossier out/ est servi tel quel par le serveur maison.
const config: NextConfig = { output: "export", images: { unoptimized: true }, trailingSlash: true };
export default config;
