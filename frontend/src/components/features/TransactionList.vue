<script setup lang="ts">
import type { Transaction } from '@/types';

interface Props {
  transactions: Transaction[];
  loading?: boolean;
}

interface Emits {
  (e: 'edit', transaction: Transaction): void;
  (e: 'delete', id: number): void;
  (e: 'toggleStatus', transaction: Transaction): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const formatDate = (dateString: string) => {
  // Remove timezone info e normaliza para UTC
  const date = dateString.includes('T')
    ? new Date(dateString)
    : new Date(dateString + 'T00:00:00');

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  });
};
</script>

<template>
  <div class="space-y-2">
    <div v-if="loading" class="text-center py-8 text-gray-500">
      Carregando...
    </div>

    <div v-else-if="transactions.length === 0" class="text-center py-8 text-gray-500">
      Nenhuma transação encontrada
    </div>

    <div v-else v-for="transaction in transactions" :key="transaction.id"
      class="bg-white rounded-lg shadow p-4 flex items-start justify-between hover:shadow-md transition-shadow cursor-pointer"
      @click="emit('edit', transaction)">
      <div class="flex-1">
        <div class="flex items-center gap-2">
          <span :class="[
            'text-sm font-medium px-2 py-1 rounded',
            transaction.type === 'income'
              ? 'bg-success-500 text-white'
              : 'bg-danger-500 text-white',
          ]">
            {{ transaction.type === 'income' ? 'Receita' : 'Despesa' }}
          </span>
          <span class="text-sm text-gray-500">{{ formatDate(transaction.date) }}</span>
        </div>
        <p class="font-medium text-gray-900 mt-1">{{ transaction.description }}</p>
        <p v-if="transaction.category_name" class="text-sm text-gray-600 mt-1">
          {{ transaction.category_name }}
        </p>
      </div>

      <div class="flex flex-col items-end gap-2">
        <span :class="[
          'text-xl font-bold',
          transaction.type === 'income' ? 'text-success-600' : 'text-danger-600',
        ]">
          {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
        </span>

        <div class="flex items-center gap-2">
          <button class="p-1.5 text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
            @click.stop="emit('delete', transaction.id)" title="Excluir">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button :class="[
            'text-xs font-medium px-2 py-1 rounded cursor-pointer hover:opacity-80 transition-opacity',
            transaction.status === 'paid'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700',
          ]" @click.stop="emit('toggleStatus', transaction)"
            :title="transaction.status === 'paid' ? 'Marcar como pendente' : 'Marcar como pago'">
            {{ transaction.status === 'paid' ? '✓ Pago' : '○ Pendente' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
