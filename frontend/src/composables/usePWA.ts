/**
 * Composable para gerenciar funcionalidades PWA
 *
 * Fornece métodos para:
 * - Detectar se o app está instalado
 * - Detectar se está rodando como PWA
 * - Mostrar prompt de instalação
 * - Verificar atualizações
 */

import { ref, onMounted } from 'vue';
import { useRegisterSW } from 'virtual:pwa-register/vue';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function usePWA() {
  const isInstalled = ref(false);
  const isStandalone = ref(false);
  const canInstall = ref(false);
  const deferredPrompt = ref<BeforeInstallPromptEvent | null>(null);

  // Hook do vite-plugin-pwa para gerenciar atualizações
  const {
    needRefresh,
    offlineReady,
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(registration: ServiceWorkerRegistration | undefined) {
      console.log('✅ Service Worker registrado');

      // Verificar atualizações a cada 60 minutos
      if (registration) {
        setInterval(() => {
          registration.update();
        }, 60 * 60 * 1000);
      }
    },
    onRegisterError(error: Error) {
      console.error('❌ Erro ao registrar Service Worker:', error);
    },
  });

  /**
   * Verifica se o app está instalado
   */
  const checkInstallation = () => {
    // Detecta se está rodando como app instalado
    const standalone = window.matchMedia('(display-mode: standalone)').matches;
    const ios = (navigator as any).standalone === true;

    isStandalone.value = standalone || ios;
    isInstalled.value = standalone || ios;
  };

  /**
   * Mostra o prompt de instalação do PWA
   */
  const promptInstall = async () => {
    if (!deferredPrompt.value) {
      console.log('Prompt de instalação não disponível');
      return false;
    }

    try {
      // Mostra o prompt
      await deferredPrompt.value.prompt();

      // Aguarda a escolha do usuário
      const { outcome } = await deferredPrompt.value.userChoice;

      console.log(`Usuário ${outcome === 'accepted' ? 'aceitou' : 'recusou'} instalar o app`);

      // Limpa o prompt
      deferredPrompt.value = null;
      canInstall.value = false;

      return outcome === 'accepted';
    } catch (error) {
      console.error('Erro ao mostrar prompt de instalação:', error);
      return false;
    }
  };

  /**
   * Atualiza o Service Worker para a nova versão
   */
  const updateApp = async () => {
    await updateServiceWorker();
  };

  onMounted(() => {
    checkInstallation();

    // Captura o evento de instalação
    window.addEventListener('beforeinstallprompt', (e: Event) => {
      e.preventDefault();
      deferredPrompt.value = e as BeforeInstallPromptEvent;
      canInstall.value = true;
      console.log('💡 App pode ser instalado');
    });

    // Detecta quando o app foi instalado
    window.addEventListener('appinstalled', () => {
      console.log('🎉 App instalado com sucesso!');
      isInstalled.value = true;
      canInstall.value = false;
      deferredPrompt.value = null;
    });
  });

  return {
    // Estado
    isInstalled,
    isStandalone,
    canInstall,
    needRefresh,
    offlineReady,

    // Métodos
    promptInstall,
    updateApp,
    checkInstallation,
  };
}
