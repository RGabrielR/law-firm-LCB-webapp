/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: se genera en /out y se sirve desde Cloudflare Pages.
  output: "export",
  // Sin barra final, igual que el canonical y el sitemap: /articulos/mediacion-jujuy
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
