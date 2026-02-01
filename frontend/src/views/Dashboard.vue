<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useTransactionsStore } from '@/stores/transactionsStore';
import { useAuthStore } from '@/stores/authStore';
import MonthSelector from '@/components/ui/MonthSelector.vue';
import BalanceCard from '@/components/ui/BalanceCard.vue';
import CategoryChart from '@/components/features/CategoryChart.vue';

const router = useRouter();
const transactionsStore = useTransactionsStore();
const authStore = useAuthStore();

const selectedMonth = ref(new Date().toISOString().slice(0, 7));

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

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

onMounted(() => {
  transactionsStore.setMonth(selectedMonth.value);
});

watch(selectedMonth, (newMonth) => {
  transactionsStore.setMonth(newMonth);
});

const handleLogout = () => {
  authStore.logout();
};
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p class="text-sm text-gray-600 mt-1">
              Olá, {{ authStore.user?.name }}!
            </p>
          </div>
          <div class="flex gap-2">
            <router-link to="/transactions" class="btn btn-primary">
              Ver Transações
            </router-link>
            <button class="btn btn-secondary" @click="handleLogout">
              Sair
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <!-- Seletor de mês -->
      <MonthSelector v-model="selectedMonth" />

      <!-- Cards de resumo -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BalanceCard
          title="Receitas"
          :value="transactionsStore.summary?.totalIncome || 0"
          type="income"
          :loading="transactionsStore.loading"
        />
        <BalanceCard
          title="Despesas"
          :value="transactionsStore.summary?.totalExpense || 0"
          type="expense"
          :loading="transactionsStore.loading"
        />
        <BalanceCard
          title="Saldo"
          :value="transactionsStore.summary?.balance || 0"
          type="balance"
          :loading="transactionsStore.loading"
        />
      </div>

      <!-- Cards de status (Pagas/Pendentes) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Receitas Pagas</p>
              <p class="text-2xl font-bold text-green-600">
                {{ formatCurrency(transactionsStore.summary?.paidIncome || 0) }}
              </p>
            </div>
            <div class="bg-green-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Receitas Pendentes</p>
              <p class="text-2xl font-bold text-yellow-600">
                {{ formatCurrency(transactionsStore.summary?.pendingIncome || 0) }}
              </p>
            </div>
            <div class="bg-yellow-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Despesas Pagas</p>
              <p class="text-2xl font-bold text-green-600">
                {{ formatCurrency(transactionsStore.summary?.paidExpense || 0) }}
              </p>
            </div>
            <div class="bg-green-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Despesas Pendentes</p>
              <p class="text-2xl font-bold text-red-600">
                {{ formatCurrency(transactionsStore.summary?.pendingExpense || 0) }}
              </p>
            </div>
            <div class="bg-red-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Gráficos por categoria -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CategoryChart
          v-if="transactionsStore.summary"
          :data="transactionsStore.summary.transactionsByCategory"
          type="expense"
        />
        <CategoryChart
          v-if="transactionsStore.summary"
          :data="transactionsStore.summary.transactionsByCategory"
          type="income"
        />
      </div>

      <!-- Últimas transações -->
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold">Últimas Transações</h3>
          <router-link
            to="/transactions"
            class="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Ver todas →
          </router-link>
        </div>
        <div v-if="transactionsStore.loading" class="text-center py-8 text-gray-500">
          Carregando...
        </div>
        <div
          v-else-if="transactionsStore.transactions.length === 0"
          class="text-center py-8 text-gray-500"
        >
          Nenhuma transação neste mês
        </div>
        <div v-else class="space-y-3">
          <div
            v-for="transaction in transactionsStore.transactions.slice(0, 5)"
            :key="transaction.id"
            class="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div>
              <p class="font-medium">{{ transaction.description }}</p>
              <p class="text-sm text-gray-600">
                {{ formatDate(transaction.date) }}
                <span v-if="transaction.category_name"> • {{ transaction.category_name }}</span>
              </p>
            </div>
            <span
              :class="[
                'font-bold text-lg',
                transaction.type === 'income' ? 'text-success-600' : 'text-danger-600',
              ]"
            >
              {{ transaction.type === 'income' ? '+' : '-' }}
              {{ formatCurrency(transaction.amount) }}
            </span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
