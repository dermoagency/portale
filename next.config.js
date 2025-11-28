/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Ottimizzazioni per sviluppo più veloce
  swcMinify: true,
  // Disabilita source maps in produzione per velocità (scelta legittima, non workaround)
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      // Aggiungere hostname specifici quando necessario (es. cloudinary, supabase, ecc.)
      // Esempio:
      // {
      //   protocol: 'https',
      //   hostname: 'res.cloudinary.com',
      // },
    ],
  },
}

module.exports = nextConfig

