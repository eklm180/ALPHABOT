/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// STATIC_EXPORT=1 produit une version 100 % statique (dossier out/) pour un hébergement sans serveur.
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  reactStrictMode: true,
  ...(isExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  ...(process.env.ASSET_PREFIX ? { assetPrefix: process.env.ASSET_PREFIX } : {}),
  poweredByHeader: false,
  ...(isExport ? {} : {
    async headers() {
      return [{ source: "/(.*)", headers: securityHeaders }];
    },
  }),
};

export default nextConfig;
