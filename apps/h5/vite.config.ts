import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import pxToViewport from 'postcss-px-to-viewport-8-plugin';
import tailwindcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const isMobile = mode === 'mobile';
  const viewportWidth = Number(env.H5_VIEWPORT_WIDTH || 375);

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      postcss: {
        plugins: [
          tailwindcss(),
          autoprefixer(),
          ...(isMobile
            ? [
                pxToViewport({
                  unitToConvert: 'px',
                  viewportWidth,
                  unitPrecision: 5,
                  viewportUnit: 'vw',
                  fontViewportUnit: 'vw',
                  propList: ['*'],
                  selectorBlackList: ['.ignore-vw', '.hairlines'],
                  minPixelValue: 1,
                  replace: true,
                  landscape: false,
                  mediaQuery: false,
                  exclude: [/node_modules/, /tailwind\.css$/],
                }),
              ]
            : []),
        ],
      },
    },
    server: {
      port: 6002,
    },
  };
});
