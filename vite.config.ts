import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project site: https://howiefenng.github.io/resume/
// Local dev and local preview stay at /.
const pagesBase = '/resume/'

export default defineConfig(({ command }) => ({
  base: command === 'build' && process.env.GITHUB_ACTIONS ? pagesBase : '/',
  plugins: [react()],
}))
