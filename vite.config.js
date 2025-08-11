import { defineConfig } from 'vite'
import { createVuePlugin } from 'vite-plugin-vue2'
import path from 'path'
import fs from 'fs'
import dotenv from 'dotenv'
dotenv.config()

const theme = process.env.VITE_VUE_APP_THEME || 'theme1';
console.log("✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅")
console.log(`✅ Using  theme: ${theme} ✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅`)
console.log("✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅")

// Path to theme inside node_modules/artiqui
// const themeRelativePath = `artiqui/assets/sass/themes/${theme}/_index.scss`
const themeRelativePath = `artiqui/assets/sass/themes/${theme}`
// const themeAbsolutePath = path.resolve(__dirname, 'node_modules', themeRelativePath)

// if (!fs.existsSync(themeAbsolutePath)) {
//   console.warn(`⚠️  Theme file not found at ${themeAbsolutePath}`)
// }

export default defineConfig({
  plugins: [createVuePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "${themeRelativePath}";`
      }
    }
  },
   server: {
    port: 5173, // Change this to your desired port
  },
})
