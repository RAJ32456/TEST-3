import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        headphones: resolve(__dirname, 'pages/0-headphones/index.html'),
        entry: resolve(__dirname, 'pages/1-entry/index.html'),
        loading: resolve(__dirname, 'pages/2-loading/index.html'),
        sorry: resolve(__dirname, 'pages/3-sorry/index.html'),
        chat: resolve(__dirname, 'pages/4-chat/index.html'),
        timeline: resolve(__dirname, 'pages/5-timeline/index.html'),
        anniversary: resolve(__dirname, 'pages/6-anniversary/index.html'),
        countdown: resolve(__dirname, 'pages/7-countdown/index.html'),
        reasons: resolve(__dirname, 'pages/8-reasons/index.html'),
        gallery: resolve(__dirname, 'pages/9-gallery/index.html'),
        final: resolve(__dirname, 'pages/10-final/index.html'),
        conclusion: resolve(__dirname, 'pages/11-conclusion/index.html')
      }
    }
  }
});
