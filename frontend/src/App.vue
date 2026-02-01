<script setup lang="ts">
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import ToastContainer from './components/ui/ToastContainer.vue';
import TabBar from './components/ui/TabBar.vue';
import PWAPrompt from './components/ui/PWAPrompt.vue';

const route = useRoute();

// Rotas que devem mostrar o TabBar (rotas autenticadas)
const showTabBar = computed(() => {
  return route.meta.requiresAuth === true;
});
</script>

<template>
  <div id="app" class="min-h-screen">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <ToastContainer />
    <TabBar v-if="showTabBar" />
    <PWAPrompt />
  </div>
</template>

<style scoped>
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Transições entre páginas */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
