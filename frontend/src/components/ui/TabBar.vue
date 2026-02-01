<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

interface TabItem {
  name: string;
  path: string;
  icon: string;
  label: string;
}

const route = useRoute();

const tabs: TabItem[] = [
  {
    name: 'Dashboard',
    path: '/',
    icon: 'home',
    label: 'Início',
  },
  {
    name: 'Transactions',
    path: '/transactions',
    icon: 'transactions',
    label: 'Transações',
  },
  {
    name: 'Recurring',
    path: '/recurring',
    icon: 'recurring',
    label: 'Fixas',
  },
];

const isActive = (path: string) => {
  return route.path === path;
};
</script>

<template>
  <nav class="tab-bar">
    <router-link
      v-for="tab in tabs"
      :key="tab.name"
      :to="tab.path"
      :class="['tab-item', { active: isActive(tab.path) }]"
    >
      <!-- Ícone Home -->
      <svg
        v-if="tab.icon === 'home'"
        class="tab-icon"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>

      <!-- Ícone Transações -->
      <svg
        v-else-if="tab.icon === 'transactions'"
        class="tab-icon"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
        />
      </svg>

      <!-- Ícone Recorrentes -->
      <svg
        v-else-if="tab.icon === 'recurring'"
        class="tab-icon"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>

      <span class="tab-label">{{ tab.label }}</span>
    </router-link>
  </nav>
</template>

<style scoped>
.tab-bar {
  @apply fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg;
  @apply flex items-center justify-around;
  @apply h-16 pb-safe z-50;
  @apply md:hidden; /* Esconde em desktop */
}

.tab-item {
  @apply flex flex-col items-center justify-center;
  @apply flex-1 h-full;
  @apply text-gray-500 transition-all duration-200;
  @apply relative;
}

.tab-item.active {
  @apply text-primary-600;
}

.tab-item.active::before {
  content: '';
  @apply absolute top-0 left-1/2 transform -translate-x-1/2;
  @apply w-12 h-1 bg-primary-600 rounded-b-full;
}

.tab-item:active {
  @apply bg-gray-50;
}

.tab-icon {
  @apply w-6 h-6 mb-1;
  @apply transition-transform duration-200;
}

.tab-item.active .tab-icon {
  @apply transform scale-110;
}

.tab-label {
  @apply text-xs font-medium;
}

/* Safe area para iPhones com notch */
@supports (padding-bottom: env(safe-area-inset-bottom)) {
  .pb-safe {
    padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
  }
}
</style>
