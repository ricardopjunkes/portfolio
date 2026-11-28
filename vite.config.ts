import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const robots = 'User-agent: *\nAllow: /\n'
const publicUrl = process.env.SITE_URL || (
  process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
)
const canonical = publicUrl ? new URL('/', publicUrl) : undefined

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-seo',
      apply: 'build',
      transformIndexHtml() {
        if (!canonical) return

        const socialImage = new URL('/images/portfolio.jpg', canonical).href
        return [
          { tag: 'link', attrs: { rel: 'canonical', href: canonical.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: canonical.href } },
          { tag: 'meta', attrs: { property: 'og:image', content: socialImage } },
          { tag: 'meta', attrs: { name: 'twitter:image', content: socialImage } },
        ]
      },
      generateBundle() {
        const sitemapUrl = canonical && new URL('/sitemap.xml', canonical).href
        this.emitFile({
          type: 'asset', fileName: 'robots.txt',
          source: sitemapUrl ? `${robots}\nSitemap: ${sitemapUrl}\n` : robots,
        })
        if (canonical) {
          this.emitFile({
            type: 'asset', fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical.href}</loc></url></urlset>\n`,
          })
        }
      },
    },
  ],
})
