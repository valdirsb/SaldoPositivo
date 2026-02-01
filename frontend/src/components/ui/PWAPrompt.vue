<script setup lang="ts">
import { ref } from 'vue';
import { usePWA } from '@/composables/usePWA';

const {
  canInstall,
  needRefresh,
  offlineReady,
  promptInstall,
  updateApp,
} = usePWA();

const showInstallBanner = ref(true);
const showUpdateBanner = ref(true);
const showOfflineBanner = ref(true);

const handleInstall = async () => {
  const installed = await promptInstall();
  if (installed) {
    showInstallBanner.value = false;
  }
};

const handleUpdate = async () => {
  showUpdateBanner.value = false;
  await updateApp();
};

const closeBanner = (type: 'install' | 'update' | 'offline') => {
  if (type === 'install') showInstallBanner.value = false;
  if (type === 'update') showUpdateBanner.value = false;
  if (type === 'offline') showOfflineBanner.value = false;
};
</script>

<template>
  <!-- Banner de Instalação -->
  <Transition name="slide-down">
    <div
      v-if="canInstall && showInstallBanner"
      class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
    >
      <div class="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between flex-wrap">
          <div class="flex items-center flex-1">
            <span class="flex p-2 rounded-lg bg-white/20">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </span>
            <p class="ml-3 font-medium">
              <span class="inline">
                Instale o app para acesso rápido e uso offline!
              </span>
            </p>
          </div>
          <div class="flex items-center gap-2 mt-2 sm:mt-0">
            <button
              @click="handleInstall"
              class="px-4 py-2 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Instalar
            </button>
            <button
              @click="closeBanner('install')"
              class="p-2 rounded-lg hover:bg-white/20 transition-colors"
              aria-label="Fechar"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Banner de Atualização -->
  <Transition name="slide-up">
    <div
      v-if="needRefresh && showUpdateBanner"
      class="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700"
    >
      <div class="p-4">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg class="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">
              Nova versão disponível
            </h3>
            <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Atualize o app para ter acesso às últimas melhorias.
            </p>
            <div class="mt-4 flex gap-2">
              <button
                @click="handleUpdate"
                class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Atualizar agora
              </button>
              <button
                @click="closeBanner('update')"
                class="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Depois
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Banner Offline Ready -->
  <Transition name="slide-up">
    <div
      v-if="offlineReady && showOfflineBanner"
      class="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 bg-green-50 dark:bg-green-900/20 rounded-lg shadow-xl border border-green-200 dark:border-green-800"
    >
      <div class="p-4">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg class="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <h3 class="text-sm font-medium text-green-900 dark:text-green-100">
              App pronto para uso offline
            </h3>
            <p class="mt-1 text-sm text-green-700 dark:text-green-200">
              Agora você pode usar o app mesmo sem conexão com a internet!
            </p>
            <button
              @click="closeBanner('offline')"
              class="mt-3 text-sm font-medium text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100"
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Animações */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-down-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}

.slide-down-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
