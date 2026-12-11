import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// A relative base makes the build work both under
// https://<user>.github.io/<repo>/ and on a custom domain.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
