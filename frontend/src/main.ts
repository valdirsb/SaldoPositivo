import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './style.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');

// Registrar Service Worker para PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // O service worker será automaticamente registrado pelo plugin vite-pwa
    // Mas podemos adicionar logs e listeners aqui
    navigator.serviceWorker.ready.then((registration) => {
      console.log('✅ Service Worker registrado:', registration);
    });

    // Listener para atualizações do app
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      console.log('🔄 Atualizando aplicação...');
      window.location.reload();
    });
  });
}
