import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/kompass/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        routes: resolve(__dirname, 'routes.html'),
        journal: resolve(__dirname, 'journal.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
