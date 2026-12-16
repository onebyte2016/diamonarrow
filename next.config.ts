import type { NextConfig } from 'next'

// Builds plain HTML files into /out, so the site runs on Vercel, Netlify or ordinary cPanel hosting.
const config: NextConfig = { output: 'export', trailingSlash: true, experimental: { globalNotFound: true } }
export default config
