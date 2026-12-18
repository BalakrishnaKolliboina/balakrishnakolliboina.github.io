import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For a project repository, set BASE_PATH to "/repository-name/" in GitHub Actions.
// For a username.github.io repository, leave it as "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
