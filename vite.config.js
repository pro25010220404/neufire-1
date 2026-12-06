import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function copyLegacyFiles() {
  return {
    name: 'copy-legacy-files',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist')
      fs.mkdirSync(dist, { recursive: true })
      for (const dir of ['assets', '_vendor']) {
        const src = path.resolve(dir)
        if (fs.existsSync(src)) {
          fs.cpSync(src, path.join(dist, dir), { recursive: true })
        }
      }
      for (const file of fs.readdirSync('.')) {
        if (/^neufire-.*\.html$/i.test(file)) {
          fs.copyFileSync(file, path.join(dist, file))
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), copyLegacyFiles()],
  server: {
    port: 5173,
  },
})
