import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// base './' sprawia, że strona działa zarówno pod adresem
// https://<login>.github.io/<repo>/, jak i pod własną domeną.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
