import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { stays } from './src/catalog.ts'
import { listing, picker } from './scripts/pages.ts'

const SITE_ORIGIN = 'https://listing-in-3d.vercel.app'
const stayFor = (url) => stays.find((stay) => '/' + stay.slug === url?.split('?')[0].replace(/\/$/, ''))

export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: ['index.html', 'listing.html', '404.html'],
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /three\.core\.js$/ },
            { name: 'three-renderer', test: /three\.module\.js$/ },
          ],
        },
      },
    },
  },
  plugins: [
    {
      name: 'stay-pages',
      enforce: 'post',
      transformIndexHtml(html, ctx) {
        const page = html.replaceAll('__SITE_ORIGIN__', SITE_ORIGIN).replace('__CARDS__', picker())
        const stay = stayFor(ctx.originalUrl)
        return stay ? listing(page, stay) : page
      },
      generateBundle(_, bundle) {
        const template = bundle['listing.html']
        for (const stay of stays) {
          const fileName = stay.slug + '.html'
          this.emitFile({ type: 'asset', fileName, source: listing(template.source, stay) })
        }
        delete bundle['listing.html']
      },
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (stayFor(req.url)) req.url = '/listing.html'
          next()
        })
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const stay = stayFor(req.url)
          if (stay) req.url = '/' + stay.slug + '.html'
          next()
        })
        return () => {
          server.middlewares.use((req, res, next) => {
            if (
              ['/index.html', '/404.html'].includes(req.url?.split('?')[0]) ||
              !req.headers.accept?.includes('text/html')
            )
              return next()
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
            res.end(readFileSync('dist/404.html'))
          })
        }
      },
    },
  ],
})
