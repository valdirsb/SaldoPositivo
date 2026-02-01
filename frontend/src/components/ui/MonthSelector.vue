<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue: string;
}

interface Emits {
  (e: 'update:modelValue', value: string): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const monthName = computed(() => {
  const [year, month] = props.modelValue.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
});

const previousMonth = () => {
  const [year, month] = props.modelValue.split('-').map(Number);
  const date = new Date(year, month - 1);
  date.setMonth(date.getMonth() - 1);
  const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  emit('update:modelValue', newMonth);
};

const nextMonth = () => {
  const [year, month] = props.modelValue.split('-').map(Number);
  const date = new Date(year, month - 1);
  date.setMonth(date.getMonth() + 1);
  const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  emit('update:modelValue', newMonth);
};

const currentMonth = () => {
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  emit('update:modelValue', month);
};
</script>

<template>
  <div class="flex items-center justify-between bg-white rounded-lg shadow p-4">
    <button
      class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      @click="previousMonth"
      title="Mês anterior"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>

    <div class="flex flex-col items-center">
      <h2 class="text-xl font-bold capitalize">{{ monthName }}</h2>
      <button
        class="text-sm text-primary-600 hover:text-primary-700 mt-1"
        @click="currentMonth"
      >
        Mês atual
      </button>
    </div>

    <button
      class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      @click="nextMonth"
      title="Próximo mês"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  </div>
</template>
