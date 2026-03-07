import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  // './' → rutas relativas en los HTML generados (compatibilidad GitHub Pages)
  base: './',
  build: {
    // '../docs' → relativo al root del proyecto (funciona en OneDrive y GITHUBS)
    outDir: '../docs',
    emptyOutDir: true,
    // Umbral de aviso de chunk: 600 KB (Vite por defecto es 500)
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        home:         resolve(__dirname, 'index.html'),
        tournament:   resolve(__dirname, 'tournament.html'),
        team:         resolve(__dirname, 'team.html'),
        compare:      resolve(__dirname, 'compare.html'),
        calendar:     resolve(__dirname, 'calendar.html'),
        match:        resolve(__dirname, 'match.html'),
        architecture: resolve(__dirname, 'architecture.html'),
        venues:       resolve(__dirname, 'venues.html'),
      },
      output: {
        // Separar vendor pesados en chunks propios — el navegador los cachea
        // entre navegaciones (hash estable si el código no cambia).
        manualChunks(id) {
          // Three.js — ~145 KB gz, solo home.js lo importa dinámicamente
          if (id.includes('node_modules/three')) return 'vendor-three'
          // GSAP core + plugins — compartido por todas las páginas
          if (id.includes('node_modules/gsap'))  return 'vendor-gsap'
          // Leaflet — exclusivo de venues.html
          if (id.includes('node_modules/leaflet')) return 'vendor-leaflet'
        }
      }
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern',
        loadPaths: [
          resolve(__dirname, 'src/styles'),
        ]
      }
    }
  },
  resolve: {
    alias: {
      '@syx':   resolve(__dirname, 'src/styles'),
      '@data':  resolve(__dirname, 'src/data'),
      '@comp':  resolve(__dirname, 'src/components'),
      '@story': resolve(__dirname, 'src/storytelling'),
      '@app':   resolve(__dirname, 'src/app'),
    }
  }
})
