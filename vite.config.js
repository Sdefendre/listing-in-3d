import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

// Replace this reserved placeholder with the public HTTPS origin at launch.
const SITE_ORIGIN = 'https://listing-in-3d.example'

export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: ['index.html', '404.html'],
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
      name: 'social-urls',
      transformIndexHtml(html) {
        return html.replaceAll('__SITE_ORIGIN__', SITE_ORIGIN)
      },
    },
    // Match a static host that uses the built 404 page on a missing route.
    {
      name: 'preview-404',
      configurePreviewServer(server) {
        return () => {
          server.middlewares.use((req, res, next) => {
            const path = req.url?.split('?')[0]
            if (
              path === '/index.html' ||
              path === '/404.html' ||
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
