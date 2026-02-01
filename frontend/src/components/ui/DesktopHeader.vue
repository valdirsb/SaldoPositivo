<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

interface Props {
  title: string;
  subtitle?: string;
  showBreadcrumb?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showBreadcrumb: true,
});

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const showDropdown = ref(false);

// Iniciais do usuário para o avatar
const userInitials = computed(() => {
  const name = authStore.user?.name || 'U';
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
});

// Breadcrumb dinâmico
const breadcrumbs = computed(() => {
  const crumbs = [{ label: 'Início', path: '/', icon: 'home' }];

  if (route.path === '/transactions') {
    crumbs.push({ label: 'Transações', path: '/transactions', icon: 'transactions' });
  } else if (route.path === '/recurring') {
    crumbs.push({ label: 'Fixas', path: '/recurring', icon: 'recurring' });
  }

  return crumbs;
});

const navigationLinks = computed(() => [
  { label: 'Dashboard', path: '/', icon: 'home', active: route.path === '/' },
  { label: 'Transações', path: '/transactions', icon: 'transactions', active: route.path === '/transactions' },
  { label: 'Fixas', path: '/recurring', icon: 'recurring', active: route.path === '/recurring' },
]);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const handleLogout = () => {
  showDropdown.value = false;
  authStore.logout();
};

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<template>
  <header class="desktop-header">
    <div class="header-content">
      <!-- Esquerda: Breadcrumb + Título -->
      <div class="header-left">
        <!-- Breadcrumb -->
        <nav v-if="showBreadcrumb" class="breadcrumb">
          <router-link
            v-for="(crumb, index) in breadcrumbs"
            :key="crumb.path"
            :to="crumb.path"
            :class="['breadcrumb-item', { active: index === breadcrumbs.length - 1 }]"
          >
            <!-- Ícone Home -->
            <svg
              v-if="crumb.icon === 'home'"
              class="breadcrumb-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>

            <!-- Ícone Transações -->
            <svg
              v-else-if="crumb.icon === 'transactions'"
              class="breadcrumb-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>

            <!-- Ícone Fixas -->
            <svg
              v-else-if="crumb.icon === 'recurring'"
              class="breadcrumb-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>

            <span>{{ crumb.label }}</span>

            <!-- Separador -->
            <svg
              v-if="index < breadcrumbs.length - 1"
              class="breadcrumb-separator"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </nav>

        <!-- Título e Subtítulo -->
        <div class="header-title-section">
          <h1 class="header-title">{{ title }}</h1>
          <p v-if="subtitle" class="header-subtitle">{{ subtitle }}</p>
        </div>
      </div>

      <!-- Centro: Navegação Rápida -->
      <nav class="header-nav">
        <router-link
          v-for="link in navigationLinks"
          :key="link.path"
          :to="link.path"
          :class="['nav-link', { active: link.active }]"
        >
          <!-- Ícone Home -->
          <svg
            v-if="link.icon === 'home'"
            class="nav-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>

          <!-- Ícone Transações -->
          <svg
            v-else-if="link.icon === 'transactions'"
            class="nav-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>

          <!-- Ícone Fixas -->
          <svg
            v-else-if="link.icon === 'recurring'"
            class="nav-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>

          <span>{{ link.label }}</span>
        </router-link>
      </nav>

      <!-- Direita: Avatar + Dropdown -->
      <div class="header-right">
        <button class="avatar-button" @click="toggleDropdown">
          <div class="avatar">
            {{ userInitials }}
          </div>
          <div class="user-info">
            <span class="user-name">{{ authStore.user?.name }}</span>
            <span class="user-email">{{ authStore.user?.email }}</span>
          </div>
          <svg class="dropdown-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <!-- Dropdown Menu -->
        <Transition name="dropdown">
          <div v-if="showDropdown" class="dropdown-menu">
            <div class="dropdown-header">
              <div class="avatar-large">
                {{ userInitials }}
              </div>
              <div class="dropdown-user-info">
                <p class="dropdown-user-name">{{ authStore.user?.name }}</p>
                <p class="dropdown-user-email">{{ authStore.user?.email }}</p>
              </div>
            </div>

            <div class="dropdown-divider"></div>

            <button class="dropdown-item" @click="handleLogout">
              <svg class="dropdown-item-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Sair</span>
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
.desktop-header {
  @apply bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800;
  @apply shadow-lg;
  @apply sticky top-0 z-40;
}

.header-content {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  @apply py-4;
  @apply flex items-center justify-between gap-6;
}

/* Esquerda: Breadcrumb + Título */
.header-left {
  @apply flex flex-col gap-2;
  @apply min-w-0 flex-1;
}

.breadcrumb {
  @apply flex items-center gap-1 text-sm;
}

.breadcrumb-item {
  @apply flex items-center gap-1.5;
  @apply text-white/70 hover:text-white;
  @apply transition-colors duration-200;
  @apply font-medium;
}

.breadcrumb-item.active {
  @apply text-white;
}

.breadcrumb-icon {
  @apply w-4 h-4;
}

.breadcrumb-separator {
  @apply w-4 h-4 text-white/50;
  @apply mx-1;
}

.header-title-section {
  @apply flex flex-col gap-1;
}

.header-title {
  @apply text-2xl font-bold text-white;
}

.header-subtitle {
  @apply text-sm text-white/80;
}

/* Centro: Navegação */
.header-nav {
  @apply hidden lg:flex items-center gap-2;
  @apply bg-white/10 backdrop-blur-sm;
  @apply rounded-lg p-1;
}

.nav-link {
  @apply flex items-center gap-2;
  @apply px-4 py-2 rounded-md;
  @apply text-white/80 hover:text-white hover:bg-white/10;
  @apply transition-all duration-200;
  @apply font-medium;
}

.nav-link.active {
  @apply bg-white text-primary-700;
  @apply shadow-md;
}

.nav-icon {
  @apply w-5 h-5;
}

/* Direita: Avatar */
.header-right {
  @apply relative;
  @apply shrink-0;
}

.avatar-button {
  @apply flex items-center gap-3;
  @apply bg-white/10 hover:bg-white/20;
  @apply backdrop-blur-sm;
  @apply rounded-lg px-3 py-2;
  @apply transition-all duration-200;
  @apply border border-white/20;
}

.avatar {
  @apply w-10 h-10;
  @apply bg-white text-primary-700;
  @apply rounded-full;
  @apply flex items-center justify-center;
  @apply font-bold text-sm;
  @apply shadow-md;
}

.user-info {
  @apply hidden xl:flex flex-col;
  @apply text-left;
  @apply min-w-0;
}

.user-name {
  @apply text-sm font-semibold text-white;
  @apply truncate;
}

.user-email {
  @apply text-xs text-white/70;
  @apply truncate;
}

.dropdown-icon {
  @apply w-5 h-5 text-white;
  @apply transition-transform duration-200;
}

.avatar-button:hover .dropdown-icon {
  @apply transform rotate-180;
}

/* Dropdown Menu */
.dropdown-menu {
  @apply absolute right-0 top-full mt-2;
  @apply w-72 bg-white rounded-xl shadow-xl;
  @apply border border-gray-200;
  @apply overflow-hidden;
  @apply z-50;
}

.dropdown-header {
  @apply p-4 bg-gradient-to-br from-primary-50 to-primary-100;
  @apply flex items-center gap-3;
}

.avatar-large {
  @apply w-14 h-14;
  @apply bg-primary-600 text-white;
  @apply rounded-full;
  @apply flex items-center justify-center;
  @apply font-bold text-lg;
  @apply shadow-md;
  @apply shrink-0;
}

.dropdown-user-info {
  @apply flex-1 min-w-0;
}

.dropdown-user-name {
  @apply font-semibold text-gray-900;
  @apply truncate;
}

.dropdown-user-email {
  @apply text-sm text-gray-600;
  @apply truncate;
}

.dropdown-divider {
  @apply h-px bg-gray-200;
}

.dropdown-item {
  @apply w-full px-4 py-3;
  @apply flex items-center gap-3;
  @apply text-gray-700 hover:bg-gray-50;
  @apply transition-colors duration-150;
  @apply font-medium;
}

.dropdown-item-icon {
  @apply w-5 h-5;
}

.dropdown-backdrop {
  @apply fixed inset-0 z-40;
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
