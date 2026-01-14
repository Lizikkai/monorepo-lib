import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import pxToViewport from 'postcss-px-to-viewport-8-plugin';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const isMobile = mode === 'mobile';
  const viewportWidth = Number(env.H5_VIEWPORT_WIDTH || 375);

  return {
    plugins: [vue()],
    css: {
      postcss: {
        plugins: isMobile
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
                exclude: [/node_modules/],
              }),
            ]
          : [],
      },
    },
    server: {
      port: 6002,
    },
  };
});
