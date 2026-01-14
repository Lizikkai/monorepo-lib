import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@repo/ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
    dedupe: ['vue'],
  },
  optimizeDeps: {
    exclude: ['@repo/ui'],
  },
  server: {
    port: 9090,
    fs: {
      allow: ['..', '../..'],
    },
  },
});
