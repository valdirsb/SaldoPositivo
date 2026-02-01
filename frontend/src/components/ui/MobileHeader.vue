<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/authStore';

interface Props {
  title: string;
  subtitle?: string;
  showMenu?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showMenu: true,
});

const authStore = useAuthStore();
const showDropdown = ref(false);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const handleLogout = () => {
  showDropdown.value = false;
  authStore.logout();
};
</script>

<template>
  <header class="mobile-header">
    <div class="mobile-header-content">
      <div class="mobile-header-left">
        <h1 class="mobile-header-title">{{ title }}</h1>
        <p v-if="subtitle" class="mobile-header-subtitle">{{ subtitle }}</p>
      </div>

      <div v-if="showMenu" class="mobile-header-right">
        <button class="menu-button" @click="toggleDropdown">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
            />
          </svg>
        </button>

        <!-- Dropdown Menu -->
        <Transition name="dropdown">
          <div v-if="showDropdown" class="dropdown-menu">
            <div class="dropdown-header">
              <p class="dropdown-user-name">{{ authStore.user?.name }}</p>
              <p class="dropdown-user-email">{{ authStore.user?.email }}</p>
            </div>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item" @click="handleLogout">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Sair
            </button>
          </div>
        </Transition>

        <!-- Backdrop -->
        <Transition name="fade">
          <div v-if="showDropdown" class="dropdown-backdrop" @click="toggleDropdown"></div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<style scoped>
.mobile-header {
  @apply bg-white border-b border-gray-200;
  @apply sticky top-0 z-40;
}

.mobile-header-content {
  @apply flex items-center justify-between;
  @apply px-4 py-3;
}

.mobile-header-left {
  @apply flex-1 min-w-0;
}

.mobile-header-title {
  @apply text-xl font-bold text-gray-900 truncate;
}

.mobile-header-subtitle {
  @apply text-sm text-gray-600 truncate mt-0.5;
}

.mobile-header-right {
  @apply ml-3 relative;
}

.menu-button {
  @apply p-2 rounded-full text-gray-600 hover:bg-gray-100;
  @apply transition-colors duration-200;
  @apply active:bg-gray-200;
}

.dropdown-menu {
  @apply absolute right-0 top-full mt-2;
  @apply w-64 bg-white rounded-lg shadow-lg;
  @apply border border-gray-200;
  @apply overflow-hidden;
}

.dropdown-header {
  @apply p-4 bg-gray-50;
}

.dropdown-user-name {
  @apply font-semibold text-gray-900 truncate;
}

.dropdown-user-email {
  @apply text-sm text-gray-600 truncate mt-0.5;
}

.dropdown-divider {
  @apply h-px bg-gray-200;
}

.dropdown-item {
  @apply w-full px-4 py-3 flex items-center gap-3;
  @apply text-gray-700 hover:bg-gray-50;
  @apply transition-colors duration-150;
  @apply active:bg-gray-100;
}

.dropdown-backdrop {
  @apply fixed inset-0 bg-transparent z-30;
}

/* Transições */
.dropdown-enter-active,
.dropdown-leave-active {
  @apply transition-all duration-200;
}

.dropdown-enter-from {
  @apply opacity-0 transform scale-95 -translate-y-2;
}

.dropdown-leave-to {
  @apply opacity-0 transform scale-95 -translate-y-2;
}

.fade-enter-active,
.fade-leave-active {
  @apply transition-opacity duration-200;
}

.fade-enter-from,
.fade-leave-to {
  @apply opacity-0;
}
</style>
