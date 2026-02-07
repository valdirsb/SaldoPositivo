<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useTransactionsStore } from '@/stores/transactionsStore';
import { useCategoriesStore } from '@/stores/categoriesStore';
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
const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

const showModal = ref(false);
const editingTransaction = ref<Transaction | undefined>();
const error = ref('');
const selectedMonth = ref(new Date().toISOString().slice(0, 7));

// Estado de expansão dos filtros (mobile)
const filtersExpanded = ref(false);

// Filtros
type FilterType = 'all' | 'income' | 'expense';
type FilterStatus = 'all' | 'paid' | 'pending';

const filterType = ref<FilterType>('all');
const filterCategory = ref<number | 'all'>('all');
const filterStatus = ref<FilterStatus>('all');

// Ordenação
type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';
const sortBy = ref<SortOption>('date-desc');

const sortOptions = [
  { value: 'date-desc', label: 'Mais recente' },
  { value: 'date-asc', label: 'Menos recente' },
  { value: 'amount-desc', label: 'Maior valor' },
  { value: 'amount-asc', label: 'Menor valor' },
];

// Categorias filtradas baseado no tipo selecionado
const filteredCategories = computed(() => {
  if (filterType.value === 'all') {
    return categoriesStore.categories;
  }
  return categoriesStore.categories.filter(cat => cat.type === filterType.value);
});

// Watch para limpar categoria quando tipo mudar e a categoria não estiver mais disponível
watch(filterType, () => {
  if (filterCategory.value !== 'all') {
    const categoryExists = filteredCategories.value.find(cat => cat.id === filterCategory.value);
    if (!categoryExists) {
      filterCategory.value = 'all';
    }
  }
});

// Contagem de filtros ativos
const activeFiltersCount = computed(() => {
  let count = 0;
  if (filterType.value !== 'all') count++;
  if (filterCategory.value !== 'all') count++;
  if (filterStatus.value !== 'all') count++;
  return count;
});

// Transações filtradas e ordenadas
const filteredAndSortedTransactions = computed(() => {
  let transactions = [...transactionsStore.transactions];

  // Aplicar filtros
  if (filterType.value !== 'all') {
    transactions = transactions.filter(t => t.type === filterType.value);
  }

  if (filterCategory.value !== 'all') {
    transactions = transactions.filter(t => t.category_id === filterCategory.value);
  }

  if (filterStatus.value !== 'all') {
    transactions = transactions.filter(t => t.status === filterStatus.value);
  }

  // Aplicar ordenação
  switch (sortBy.value) {
    case 'date-desc':
      return transactions.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    case 'date-asc':
      return transactions.sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    case 'amount-desc':
      return transactions.sort((a, b) => b.amount - a.amount);
    case 'amount-asc':
      return transactions.sort((a, b) => a.amount - b.amount);
    default:
      return transactions;
  }
});

// Limpar filtros
const clearFilters = () => {
  filterType.value = 'all';
  filterCategory.value = 'all';
  filterStatus.value = 'all';
};

// Toggle expansão dos filtros
const toggleFilters = () => {
  filtersExpanded.value = !filtersExpanded.value;
};

onMounted(() => {
  transactionsStore.setMonth(selectedMonth.value);
  categoriesStore.fetchCategories();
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

      <!-- Filtros e Ordenação -->
      <div class="bg-white rounded-lg shadow p-4 space-y-4">
        <div class="flex items-center justify-between">
          <button
            @click="toggleFilters"
            class="flex items-center gap-2 md:cursor-default md:pointer-events-none flex-1 md:flex-none"
          >
            <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <h3 class="text-sm font-semibold text-gray-700">
              Filtros e Ordenação
            </h3>
            <!-- Badge de contagem (apenas mobile quando há filtros) -->
            <span
              v-if="activeFiltersCount > 0 && !filtersExpanded"
              class="md:hidden bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ activeFiltersCount }}
            </span>
            <!-- Ícone de expansão (apenas mobile) -->
            <svg
              class="w-5 h-5 text-gray-500 transition-transform md:hidden ml-auto"
              :class="{ 'rotate-180': filtersExpanded }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button
            v-if="filterType !== 'all' || filterCategory !== 'all' || filterStatus !== 'all'"
            @click="clearFilters"
            class="text-xs text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
          >
            Limpar filtros
          </button>
        </div>

        <!-- Campos de filtro (ocultos no mobile quando minimizado) -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"
          :class="{ 'hidden md:grid': !filtersExpanded }"
        >
          <!-- Filtro por Tipo -->
          <div>
            <label for="filter-type" class="block text-xs font-medium text-gray-600 mb-1">
              Tipo
            </label>
            <select
              id="filter-type"
              v-model="filterType"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-900 text-sm cursor-pointer transition-all"
            >
              <option value="all">Todos</option>
              <option value="income">Receitas</option>
              <option value="expense">Despesas</option>
            </select>
          </div>

          <!-- Filtro por Categoria -->
          <div>
            <label for="filter-category" class="block text-xs font-medium text-gray-600 mb-1">
              Categoria
            </label>
            <select
              id="filter-category"
              v-model="filterCategory"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-900 text-sm cursor-pointer transition-all"
            >
              <option value="all">Todas</option>
              <option v-for="category in filteredCategories" :key="category.id" :value="category.id">
                {{ category.name }} ({{ category.type === 'income' ? 'Receita' : 'Despesa' }})
              </option>
            </select>
          </div>

          <!-- Filtro por Status -->
          <div>
            <label for="filter-status" class="block text-xs font-medium text-gray-600 mb-1">
              Status
            </label>
            <select
              id="filter-status"
              v-model="filterStatus"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-900 text-sm cursor-pointer transition-all"
            >
              <option value="all">Todos</option>
              <option value="paid">Pagos</option>
              <option value="pending">Pendentes</option>
            </select>
          </div>

          <!-- Ordenação -->
          <div>
            <label for="sort-select" class="block text-xs font-medium text-gray-600 mb-1">
              Ordenar por
            </label>
            <select
              id="sort-select"
              v-model="sortBy"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-900 text-sm cursor-pointer transition-all"
            >
              <option v-for="option in sortOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
          </div>
        </div>

        <!-- Contador de resultados -->
        <div class="text-xs text-gray-500 pt-2 border-t border-gray-200">
          Mostrando {{ filteredAndSortedTransactions.length }} de {{ transactionsStore.transactions.length }} transação(ões)
        </div>
      </div>

      <TransactionList
        :transactions="filteredAndSortedTransactions"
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
