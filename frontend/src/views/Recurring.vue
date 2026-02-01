<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRecurringStore } from '@/stores/recurringStore';
import { useCategoriesStore } from '@/stores/categoriesStore';
import { useAuthStore } from '@/stores/authStore';
import type { RecurringTemplate, RecurringTemplateCreateData, RecurringFrequency, TransactionType } from '@/types';
import Modal from '@/components/ui/Modal.vue';

const recurringStore = useRecurringStore();
const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

const showModal = ref(false);
const editingTemplate = ref<RecurringTemplate | undefined>();
const error = ref('');

// Dados do formulário
const type = ref<TransactionType>('expense');
const amount = ref('');
const description = ref('');
const frequency = ref<RecurringFrequency>('monthly');
const day_of_month = ref<number>(new Date().getDate());
const start_date = ref(new Date().toISOString().split('T')[0]);
const end_date = ref('');
const category_id = ref<number | undefined>();

const availableCategories = computed(() => {
  return type.value === 'income'
    ? categoriesStore.incomeCategories
    : categoriesStore.expenseCategories;
});

const frequencyLabels: Record<RecurringFrequency, string> = {
  daily: 'Diário',
  weekly: 'Semanal',
  monthly: 'Mensal',
  yearly: 'Anual',
};

onMounted(() => {
  recurringStore.fetchTemplates();
  if (categoriesStore.categories.length === 0) {
    categoriesStore.fetchCategories();
  }
});

const openCreateModal = () => {
  editingTemplate.value = undefined;
  type.value = 'expense';
  amount.value = '';
  description.value = '';
  frequency.value = 'monthly';
  day_of_month.value = new Date().getDate();
  start_date.value = new Date().toISOString().split('T')[0];
  end_date.value = '';
  category_id.value = undefined;
  showModal.value = true;
};

const openEditModal = (template: RecurringTemplate) => {
  editingTemplate.value = template;
  type.value = template.type;
  amount.value = template.amount.toString();
  description.value = template.description;
  frequency.value = template.frequency;
  day_of_month.value = template.day_of_month || new Date().getDate();
  start_date.value = template.start_date.split('T')[0];
  end_date.value = template.end_date ? template.end_date.split('T')[0] : '';
  category_id.value = template.category_id || undefined;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editingTemplate.value = undefined;
  error.value = '';
};

const handleSubmit = async () => {
  try {
    error.value = '';
    const data: RecurringTemplateCreateData = {
      type: type.value,
      amount: parseFloat(amount.value),
      description: description.value,
      frequency: frequency.value,
      day_of_month: frequency.value === 'monthly' ? day_of_month.value : undefined,
      start_date: start_date.value,
      end_date: end_date.value || undefined,
      category_id: category_id.value,
    };

    if (editingTemplate.value) {
      await recurringStore.updateTemplate(editingTemplate.value.id, data);
    } else {
      await recurringStore.createTemplate(data);
    }
    closeModal();
  } catch (err: any) {
    error.value = err.response?.data?.error?.message || 'Erro ao salvar template';
  }
};

const handleDelete = async (id: number) => {
  if (!confirm('Tem certeza que deseja excluir este template?')) {
    return;
  }

  try {
    await recurringStore.deleteTemplate(id);
  } catch (err: any) {
    alert(err.response?.data?.error?.message || 'Erro ao excluir template');
  }
};

const handleGenerate = async (id: number) => {
  if (!confirm('Deseja gerar uma transação a partir deste template?')) {
    return;
  }

  try {
    await recurringStore.generateTransaction(id);
    alert('Transação gerada com sucesso!');
  } catch (err: any) {
    alert(err.response?.data?.error?.message || 'Erro ao gerar transação');
  }
};

const handleGenerateFuture = async (id: number) => {
  if (!confirm('Deseja gerar transações futuras para os próximos 12 meses?')) {
    return;
  }

  try {
    const result = await recurringStore.generateFutureTransactions(id, 12);
    alert(result.message);
  } catch (err: any) {
    alert(err.response?.data?.error?.message || 'Erro ao gerar transações futuras');
  }
};

const handleToggleActive = async (template: RecurringTemplate) => {
  try {
    await recurringStore.updateTemplate(template.id, {
      is_active: !template.is_active,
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
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Transações Recorrentes</h1>
            <p class="text-sm text-gray-600 mt-1">
              Gerencie suas despesas e receitas fixas
            </p>
          </div>
          <div class="flex gap-2">
            <router-link to="/" class="btn btn-secondary">
              Dashboard
            </router-link>
            <router-link to="/transactions" class="btn btn-secondary">
              Transações
            </router-link>
            <button class="btn btn-secondary" @click="handleLogout">
              Sair
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-6 flex justify-between items-center">
        <p class="text-gray-600">
          {{ recurringStore.templates.length }} template(s) criado(s)
        </p>
        <button class="btn btn-primary" @click="openCreateModal">
          + Novo Template
        </button>
      </div>

      <div v-if="recurringStore.loading" class="text-center py-8 text-gray-500">
        Carregando...
      </div>

      <div v-else-if="recurringStore.templates.length === 0" class="text-center py-8 text-gray-500">
        Nenhum template criado
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="template in recurringStore.templates"
          :key="template.id"
          class="bg-white rounded-lg shadow p-4"
        >
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2">
                <span
                  :class="[
                    'text-sm font-medium px-2 py-1 rounded',
                    template.type === 'income'
                      ? 'bg-success-500 text-white'
                      : 'bg-danger-500 text-white',
                  ]"
                >
                  {{ template.type === 'income' ? 'Receita' : 'Despesa' }}
                </span>
                <span class="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  {{ frequencyLabels[template.frequency] }}
                </span>
                <button
                  :class="[
                    'text-xs px-2 py-1 rounded',
                    template.is_active
                      ? 'bg-success-100 text-success-700'
                      : 'bg-gray-100 text-gray-700',
                  ]"
                  @click="handleToggleActive(template)"
                >
                  {{ template.is_active ? 'Ativo' : 'Inativo' }}
                </button>
              </div>
              <p class="font-medium text-gray-900">{{ template.description }}</p>
              <p class="text-sm text-gray-600 mt-1">
                <span v-if="template.frequency === 'monthly' && template.day_of_month">
                  Dia {{ template.day_of_month }} de cada mês •
                </span>
                Início: {{ new Date(template.start_date).toLocaleDateString('pt-BR') }}
                <span v-if="template.end_date">
                  • Fim: {{ new Date(template.end_date).toLocaleDateString('pt-BR') }}
                </span>
              </p>
            </div>

            <div class="flex items-center gap-4">
              <span
                :class="[
                  'text-xl font-bold',
                  template.type === 'income' ? 'text-success-600' : 'text-danger-600',
                ]"
              >
                {{ formatCurrency(template.amount) }}
              </span>

              <div class="flex gap-2">
                <button
                  v-if="template.is_active"
                  class="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  @click="handleGenerate(template.id)"
                  title="Gerar transação única"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
                <button
                  v-if="template.is_active"
                  class="p-2 text-success-600 hover:bg-success-50 rounded-lg transition-colors"
                  @click="handleGenerateFuture(template.id)"
                  title="Gerar transações futuras"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </button>
                <button
                  class="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                  @click="openEditModal(template)"
                  title="Editar"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  class="p-2 text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                  @click="handleDelete(template.id)"
                  title="Excluir"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <Modal
      :show="showModal"
      :title="editingTemplate ? 'Editar Template' : 'Novo Template'"
      @close="closeModal"
    >
      <div v-if="error" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
        <p class="text-sm text-red-600">{{ error }}</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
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

        <div>
          <label for="amount" class="label">Valor</label>
          <input
            id="amount"
            v-model="amount"
            type="number"
            step="0.01"
            min="0.01"
            class="input"
            required
          />
        </div>

        <div>
          <label for="description" class="label">Descrição</label>
          <input
            id="description"
            v-model="description"
            type="text"
            class="input"
            required
          />
        </div>

        <div>
          <label for="frequency" class="label">Frequência</label>
          <select id="frequency" v-model="frequency" class="input" required>
            <option value="daily">Diário</option>
            <option value="weekly">Semanal</option>
            <option value="monthly">Mensal</option>
            <option value="yearly">Anual</option>
          </select>
        </div>

        <div v-if="frequency === 'monthly'">
          <label for="day_of_month" class="label">Dia do mês</label>
          <input
            id="day_of_month"
            v-model.number="day_of_month"
            type="number"
            min="1"
            max="31"
            class="input"
            required
          />
          <p class="text-xs text-gray-500 mt-1">
            Dia do mês para gerar a transação (1-31)
          </p>
        </div>

        <div>
          <label for="category" class="label">Categoria (opcional)</label>
          <select id="category" v-model="category_id" class="input">
            <option :value="undefined">Sem categoria</option>
            <option
              v-for="category in availableCategories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>

        <div>
          <label for="start_date" class="label">Data de início</label>
          <input
            id="start_date"
            v-model="start_date"
            type="date"
            class="input"
            required
          />
        </div>

        <div>
          <label for="end_date" class="label">Data de término (opcional)</label>
          <input
            id="end_date"
            v-model="end_date"
            type="date"
            class="input"
          />
        </div>

        <div class="flex gap-2 pt-2">
          <button type="button" class="btn btn-secondary flex-1" @click="closeModal">
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary flex-1">
            {{ editingTemplate ? 'Atualizar' : 'Criar' }}
          </button>
        </div>
      </form>
    </Modal>
  </div>
</template>
