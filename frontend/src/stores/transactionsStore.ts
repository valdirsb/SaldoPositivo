import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Transaction, TransactionCreateData, MonthlySummary } from '@/types';
import { transactionsService } from '@/services/transactionsService';

export const useTransactionsStore = defineStore('transactions', () => {
  const transactions = ref<Transaction[]>([]);
  const summary = ref<MonthlySummary | null>(null);
  const loading = ref(false);
  const currentMonth = ref(new Date().toISOString().slice(0, 7));

  const fetchTransactions = async (month?: string) => {
    loading.value = true;
    try {
      transactions.value = await transactionsService.getTransactions(month || currentMonth.value);
    } finally {
      loading.value = false;
    }
  };

  const fetchSummary = async (month?: string) => {
    try {
      summary.value = await transactionsService.getMonthlySummary(month || currentMonth.value);
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const createTransaction = async (data: TransactionCreateData): Promise<Transaction> => {
    const transaction = await transactionsService.createTransaction(data);
    await fetchTransactions(currentMonth.value);
    await fetchSummary(currentMonth.value);
    return transaction;
  };

  const updateTransaction = async (
    id: number,
    data: Partial<TransactionCreateData>
  ): Promise<Transaction> => {
    const transaction = await transactionsService.updateTransaction(id, data);
    await fetchTransactions(currentMonth.value);
    await fetchSummary(currentMonth.value);
    return transaction;
  };

  const deleteTransaction = async (id: number): Promise<void> => {
    await transactionsService.deleteTransaction(id);
    await fetchTransactions(currentMonth.value);
    await fetchSummary(currentMonth.value);
  };

  const setMonth = (month: string) => {
    currentMonth.value = month;
    fetchTransactions(month);
    fetchSummary(month);
  };

  return {
    transactions,
    summary,
    loading,
    currentMonth,
    fetchTransactions,
    fetchSummary,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    setMonth,
  };
});
