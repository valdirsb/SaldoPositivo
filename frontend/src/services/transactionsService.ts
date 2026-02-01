import api from './api';
import type { Transaction, TransactionCreateData, MonthlySummary } from '@/types';

export const transactionsService = {
  async getTransactions(month?: string): Promise<Transaction[]> {
    const params = month ? { month } : {};
    const response = await api.get<Transaction[]>('/transactions', { params });
    return response.data;
  },

  async getTransaction(id: number): Promise<Transaction> {
    const response = await api.get<Transaction>(`/transactions/${id}`);
    return response.data;
  },

  async createTransaction(data: TransactionCreateData): Promise<Transaction> {
    const response = await api.post<Transaction>('/transactions', data);
    return response.data;
  },

  async updateTransaction(id: number, data: Partial<TransactionCreateData>): Promise<Transaction> {
    const response = await api.put<Transaction>(`/transactions/${id}`, data);
    return response.data;
  },

  async deleteTransaction(id: number): Promise<void> {
    await api.delete(`/transactions/${id}`);
  },

  async getMonthlySummary(month?: string): Promise<MonthlySummary> {
    const params = month ? { month } : {};
    const response = await api.get<MonthlySummary>('/transactions/summary', { params });
    return response.data;
  },
};
