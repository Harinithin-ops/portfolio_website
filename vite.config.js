import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Copy resume from root to public folder so it gets served and bundled
const sourceDir = path.resolve(__dirname, 'resume')
const destDir = path.resolve(__dirname, 'public/resume')

try {
  if (fs.existsSync(sourceDir)) {
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true })
    }
    const files = fs.readdirSync(sourceDir)
    for (const file of files) {
      fs.copyFileSync(path.join(sourceDir, file), path.join(destDir, file))
    }
  }
} catch (error) {
  console.error('Error copying resume to public directory:', error)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
  }
})
