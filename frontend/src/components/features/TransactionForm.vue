<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue';
import { useCategoriesStore } from '@/stores/categoriesStore';
import type { Transaction, TransactionCreateData, TransactionType, TransactionStatus } from '@/types';

interface Props {
  transaction?: Transaction;
}

interface Emits {
  (e: 'submit', data: TransactionCreateData): void;
  (e: 'cancel'): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();
const categoriesStore = useCategoriesStore();

const type = ref<TransactionType>('expense');
const amount = ref('');
const description = ref('');
const date = ref(new Date().toISOString().split('T')[0]);
const category_id = ref<number | null>(null);
const status = ref<TransactionStatus>('pending');

// Categorias filtradas pelo tipo
const availableCategories = computed(() => {
  return type.value === 'income'
    ? categoriesStore.incomeCategories
    : categoriesStore.expenseCategories;
});

onMounted(() => {
  if (categoriesStore.categories.length === 0) {
    categoriesStore.fetchCategories();
  }
});

// Preencher formulário se estiver editando
watch(
  () => props.transaction,
  (newTransaction) => {
    if (newTransaction) {
      type.value = newTransaction.type;
      amount.value = newTransaction.amount.toString();
      description.value = newTransaction.description;
      // Extrair apenas a data no formato YYYY-MM-DD
      const dateStr = newTransaction.date.includes('T')
        ? newTransaction.date.split('T')[0]
        : newTransaction.date.substring(0, 10);
      date.value = dateStr;
      category_id.value = newTransaction.category_id || null;
      status.value = newTransaction.status || 'pending';
    }
  },
  { immediate: true }
);

// Limpar categoria ao trocar tipo
watch(type, () => {
  category_id.value = null;
});

const handleSubmit = () => {
  const data: TransactionCreateData = {
    type: type.value,
    amount: parseFloat(amount.value),
    description: description.value,
    date: date.value,
    category_id: category_id.value,
    status: status.value,
  };

  emit('submit', data);
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Tipo -->
    <div>
      <label class="label">Tipo</label>
      <div class="flex gap-2">
        <button
          type="button"
          :class="[
            'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
            type === 'income'
              ? 'bg-success-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
          @click="type = 'income'"
        >
          Receita
        </button>
        <button
          type="button"
          :class="[
            'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
            type === 'expense'
              ? 'bg-danger-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
          @click="type = 'expense'"
        >
          Despesa
        </button>
      </div>
    </div>

    <!-- Valor -->
    <div>
      <label for="amount" class="label">Valor</label>
      <input
        id="amount"
        v-model="amount"
        type="number"
        step="0.01"
        min="0.01"
        class="input"
        placeholder="0.00"
        required
      />
    </div>

    <!-- Descrição -->
    <div>
      <label for="description" class="label">Descrição</label>
      <input
        id="description"
        v-model="description"
        type="text"
        class="input"
        placeholder="Ex: Almoço, Salário, Conta de luz..."
        required
      />
    </div>

    <!-- Categoria -->
    <div>
      <label for="category" class="label">Categoria (opcional)</label>
      <select
        id="category"
        v-model.number="category_id"
        class="input"
      >
        <option :value="null">Sem categoria</option>
        <option
          v-for="category in availableCategories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </option>
      </select>
    </div>

    <!-- Data -->
    <div>
      <label for="date" class="label">Data</label>
      <input
        id="date"
        v-model="date"
        type="date"
        class="input"
        required
      />
    </div>

    <!-- Status -->
    <div>
      <label class="label">Status</label>
      <div class="flex gap-2">
        <button
          type="button"
          :class="[
            'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
            status === 'pending'
              ? 'bg-warning-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
          @click="status = 'pending'"
        >
          Pendente
        </button>
        <button
          type="button"
          :class="[
            'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
            status === 'paid'
              ? 'bg-success-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
          @click="status = 'paid'"
        >
          Pago
        </button>
      </div>
    </div>

    <!-- Botões -->
    <div class="flex gap-2 pt-2">
      <button type="button" class="btn btn-secondary flex-1" @click="emit('cancel')">
        Cancelar
      </button>
      <button type="submit" class="btn btn-primary flex-1">
        {{ transaction ? 'Atualizar' : 'Adicionar' }}
      </button>
    </div>
  </form>
</template>
