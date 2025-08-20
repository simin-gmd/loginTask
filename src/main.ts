import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router';
import vuetify from './plugins/vuetify';
import '@/assets/styles/style.scss';
import VueTablerIcons from 'vue-tabler-icons';

const app = createApp(App);
app.use(router);

app.use(createPinia());
app.use(VueTablerIcons);
app.use(vuetify).mount('#app');
