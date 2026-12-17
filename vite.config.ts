import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { cpSync, copyFileSync } from 'node:fs'

export default defineConfig({
  plugins: [react(), {
    name: 'pdf-character-maps',
    apply: 'build',
    writeBundle({dir}) {
      if (!dir) throw new Error('Missing build directory')
      cpSync('node_modules/pdfjs-dist/cmaps', dir+'/cmaps', {recursive:true})
      copyFileSync('node_modules/pdfjs-dist/LICENSE', dir+'/pdfjs-LICENSE.txt')
    },
  }],
})
