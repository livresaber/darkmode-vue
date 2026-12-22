import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    cssInjectedByJsPlugin(),
    vue()
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/main-darkmode.js'),
      name: 'DarkModeVue',
      // the proper extensions will be added
      fileName: 'darkmode-vue'
    },
    rollupOptions: {
      // vue is provided by the app (peerDependency) and must not be bundled
      external: ['vue'],
      output: {
        exports: 'named',
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
