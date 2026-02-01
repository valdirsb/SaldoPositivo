<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  title: string;
  value: number;
  type?: 'income' | 'expense' | 'balance';
  loading?: boolean;
}

const props = defineProps<Props>();

const formattedValue = computed(() => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(props.value);
});

const colorClasses = computed(() => {
  if (props.type === 'income') {
    return 'text-success-600 bg-success-50 border-success-200';
  }
  if (props.type === 'expense') {
    return 'text-danger-600 bg-danger-50 border-danger-200';
  }
  if (props.type === 'balance') {
    return props.value >= 0
      ? 'text-success-600 bg-success-50 border-success-200'
      : 'text-danger-600 bg-danger-50 border-danger-200';
  }
  return 'text-gray-900 bg-white border-gray-200';
});

const iconPath = computed(() => {
  if (props.type === 'income') {
    return 'M7 11l5-5m0 0l5 5m-5-5v12';
  }
  if (props.type === 'expense') {
    return 'M17 13l-5 5m0 0l-5-5m5 5V6';
  }
  if (props.type === 'balance') {
    return 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
  }
  return '';
});
</script>

<template>
  <div :class="['rounded-lg border-2 p-6 transition-all', colorClasses]">
    <div class="flex items-center justify-between mb-2">
      <span class="text-sm font-medium opacity-80">{{ title }}</span>
      <svg
        v-if="iconPath"
        class="w-6 h-6 opacity-60"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="iconPath" />
      </svg>
    </div>
    <div v-if="loading" class="text-2xl font-bold animate-pulse">
      Carregando...
    </div>
    <div v-else class="text-3xl font-bold">
      {{ formattedValue }}
    </div>
  </div>
</template>
