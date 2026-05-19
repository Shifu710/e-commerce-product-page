import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
          ui: ['element-plus', '@element-plus/icons-vue', 'vant'],
          charts: ['echarts'],
          http: ['axios'],
        },
      },
    },
  },
})
