import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: process.env.CF_BUILD === "1" ? "standalone" : undefined,
  turbopack: {
    root: projectRoot,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Rutas viejas de Experiencia Ambientalia → páginas nuevas.
      { source: "/mar-chiquita", destination: "/programas/ambientalia", permanent: true },
      {
        source: "/mono-lake",
        destination: "/programas/ambientalia/lagos-salados",
        permanent: true,
      },
      { source: "/tucuman", destination: "/programas/ambientalia", permanent: true },
      {
        source: "/en/mar-chiquita",
        destination: "/en/programs/ambientalia",
        permanent: true,
      },
      {
        source: "/en/mono-lake",
        destination: "/en/programs/ambientalia/saline-lakes",
        permanent: true,
      },
      {
        source: "/en/tucuman",
        destination: "/en/programs/ambientalia",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
