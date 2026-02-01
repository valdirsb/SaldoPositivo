<script setup lang="ts">
interface Props {
  icon?: 'plus' | 'edit';
  label?: string;
}

interface Emits {
  (e: 'click'): void;
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'plus',
});

const emit = defineEmits<Emits>();

const handleClick = () => {
  emit('click');
};
</script>

<template>
  <button class="fab" @click="handleClick" :aria-label="label">
    <!-- Ícone Plus -->
    <svg
      v-if="icon === 'plus'"
      class="fab-icon"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2.5"
        d="M12 4v16m8-8H4"
      />
    </svg>

    <!-- Ícone Edit -->
    <svg
      v-else-if="icon === 'edit'"
      class="fab-icon"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  </button>
</template>

<style scoped>
.fab {
  @apply fixed bottom-20 right-4 md:bottom-8;
  @apply w-14 h-14 rounded-full;
  @apply bg-primary-600 text-white shadow-lg;
  @apply flex items-center justify-center;
  @apply transition-all duration-300;
  @apply hover:bg-primary-700 hover:shadow-xl;
  @apply active:scale-95;
  @apply z-40;
}

.fab:hover {
  @apply transform scale-110;
}

.fab:active {
  @apply transform scale-100;
}

.fab-icon {
  @apply w-7 h-7;
}

/* Animação de entrada */
@keyframes fab-enter {
  from {
    opacity: 0;
    transform: scale(0) rotate(-180deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

.fab {
  animation: fab-enter 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Ripple effect */
.fab::before {
  content: '';
  @apply absolute inset-0 rounded-full;
  @apply bg-white opacity-0;
  @apply transition-opacity duration-300;
}

.fab:active::before {
  @apply opacity-20;
}
</style>
