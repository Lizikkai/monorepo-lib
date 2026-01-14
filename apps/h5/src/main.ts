import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { setupVhCssVar } from './utils/vh';

import './styles/tailwind.css';
import './styles/reset.css';
import './styles/mobile.css';

setupVhCssVar();
const app = createApp(App);
app.use(router);
app.mount('#app');
