import { createApp } from 'vue';
import App from './App.vue';
import { setupVhCssVar } from './utils/vh';

import './styles/reset.css';
import './styles/mobile.css';

setupVhCssVar();
createApp(App).mount('#app');
