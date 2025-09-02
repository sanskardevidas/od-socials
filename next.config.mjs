// next.config.mjs
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Optional: silences the “workspace root” warning if you saw it earlier
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
