<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useTransactionsStore } from '@/stores/transactionsStore';
import { useAuthStore } from '@/stores/authStore';
import type { Transaction, TransactionCreateData } from '@/types';
import MobileHeader from '@/components/ui/MobileHeader.vue';
import DesktopHeader from '@/components/ui/DesktopHeader.vue';
import FloatingActionButton from '@/components/ui/FloatingActionButton.vue';
import Modal from '@/components/ui/Modal.vue';
import MonthSelector from '@/components/ui/MonthSelector.vue';
import TransactionForm from '@/components/features/TransactionForm.vue';
import TransactionList from '@/components/features/TransactionList.vue';

const transactionsStore = useTransactionsStore();
const authStore = useAuthStore();

const showModal = ref(false);
const editingTransaction = ref<Transaction | undefined>();
const error = ref('');
const selectedMonth = ref(new Date().toISOString().slice(0, 7));

onMounted(() => {
  transactionsStore.setMonth(selectedMonth.value);
});

watch(selectedMonth, (newMonth) => {
  transactionsStore.setMonth(newMonth);
});

const openCreateModal = () => {
  editingTransaction.value = undefined;
  showModal.value = true;
};

const openEditModal = (transaction: Transaction) => {
  editingTransaction.value = transaction;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editingTransaction.value = undefined;
  error.value = '';
};

const handleSubmit = async (data: TransactionCreateData) => {
  try {
    error.value = '';
    if (editingTransaction.value) {
      await transactionsStore.updateTransaction(editingTransaction.value.id, data);
    } else {
      await transactionsStore.createTransaction(data);
    }
    closeModal();
  } catch (err: any) {
    error.value = err.response?.data?.error?.message || 'Erro ao salvar transação';
  }
};

const handleDelete = async (id: number) => {
  if (!confirm('Tem certeza que deseja excluir esta transação?')) {
    return;
  }

  try {
    await transactionsStore.deleteTransaction(id);
  } catch (err: any) {
    alert(err.response?.data?.error?.message || 'Erro ao excluir transação');
  }
};

const handleToggleStatus = async (transaction: Transaction) => {
  try {
    const newStatus = transaction.status === 'paid' ? 'pending' : 'paid';
    await transactionsStore.updateTransaction(transaction.id, {
      status: newStatus,
    });
  } catch (err: any) {
    alert(err.response?.data?.error?.message || 'Erro ao atualizar status');
  }
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const handleLogout = () => {
  authStore.logout();
};
</script>

<template>
  <div class="view-container">
    <!-- Mobile Header -->
    <div class="md:hidden">
      <MobileHeader
        title="Transações"
        :subtitle="`${transactionsStore.transactions.length} transação(ões)`"
      />
    </div>

    <!-- Desktop Header -->
    <div class="hidden md:block">
      <DesktopHeader
        title="Transações"
        :subtitle="`${transactionsStore.transactions.length} transação(ões) no período`"
      />
    </div>

    <main class="main-content">
      <!-- Seletor de mês -->
      <MonthSelector v-model="selectedMonth" />

      <!-- Cards de informações -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Receitas Pagas -->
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

        <!-- Total de Despesas -->
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Total de Despesas</p>
              <p class="text-2xl font-bold text-red-600">
                {{ formatCurrency(transactionsStore.summary?.totalExpense || 0) }}
              </p>
            </div>
            <div class="bg-red-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Despesas Pendentes -->
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Despesas Pendentes</p>
              <p class="text-2xl font-bold text-yellow-600">
                {{ formatCurrency(transactionsStore.summary?.pendingExpense || 0) }}
              </p>
            </div>
            <div class="bg-yellow-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Saldo -->
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Saldo</p>
              <p class="text-2xl font-bold" :class="(transactionsStore.summary?.balance || 0) >= 0 ? 'text-blue-600' : 'text-red-600'">
                {{ formatCurrency(transactionsStore.summary?.balance || 0) }}
              </p>
            </div>
            <div class="bg-blue-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop: Botão tradicional -->
      <div class="hidden md:flex justify-between items-center">
        <div>
          <p class="text-gray-600">
            {{ transactionsStore.transactions.length }} transação(ões) no mês selecionado
          </p>
        </div>
        <button class="btn btn-primary" @click="openCreateModal">
          + Nova Transação
        </button>
      </div>

      <!-- Mobile: FAB -->
      <FloatingActionButton
        class="md:hidden"
        icon="plus"
        label="Nova Transação"
        @click="openCreateModal"
      />

      <TransactionList
        :transactions="transactionsStore.transactions"
        :loading="transactionsStore.loading"
        @edit="openEditModal"
        @delete="handleDelete"
        @toggle-status="handleToggleStatus"
      />
    </main>

    <Modal
      :show="showModal"
      :title="editingTransaction ? 'Editar Transação' : 'Nova Transação'"
      @close="closeModal"
    >
      <div v-if="error" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
        <p class="text-sm text-red-600">{{ error }}</p>
      </div>
      <TransactionForm
        :transaction="editingTransaction"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </Modal>
  </div>
</template>

<style scoped>
.view-container {
  @apply min-h-screen bg-gray-50;
}

.main-content {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  @apply py-4 md:py-8 space-y-4 md:space-y-6;
  @apply pb-20 md:pb-8; /* Espaço extra no mobile para o TabBar */
}
</style>
