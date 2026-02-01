<script setup lang="ts">
import { computed } from 'vue';
import { Doughnut } from 'vue-chartjs';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  data: Array<{
    categoryName: string;
    categoryColor: string;
    type: string;
    total: number;
  }>;
  type?: 'income' | 'expense';
}

const props = defineProps<Props>();

const filteredData = computed(() => {
  if (!props.type) return props.data;
  return props.data.filter((item) => item.type === props.type);
});

const chartData = computed<ChartData<'doughnut'>>(() => {
  return {
    labels: filteredData.value.map((item) => item.categoryName || 'Sem categoria'),
    datasets: [
      {
        data: filteredData.value.map((item) => parseFloat(item.total.toString())),
        backgroundColor: filteredData.value.map((item) => item.categoryColor || '#6B7280'),
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };
});

const chartOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        padding: 15,
        font: {
          size: 12,
        },
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const label = context.label || '';
          const value = context.parsed;
          const formatted = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(value);
          return `${label}: ${formatted}`;
        },
      },
    },
  },
};
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h3 class="text-lg font-semibold mb-4">
      {{ type === 'income' ? 'Receitas' : 'Despesas' }} por Categoria
    </h3>
    <div v-if="filteredData.length === 0" class="text-center py-8 text-gray-500">
      Nenhum dado para exibir
    </div>
    <div v-else class="relative" style="height: 300px">
      <Doughnut :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>
