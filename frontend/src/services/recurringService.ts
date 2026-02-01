import api from './api';
import type { RecurringTemplate, RecurringTemplateCreateData } from '@/types';

export const recurringService = {
  async getTemplates(): Promise<RecurringTemplate[]> {
    const response = await api.get<RecurringTemplate[]>('/recurring');
    return response.data;
  },

  async getTemplate(id: number): Promise<RecurringTemplate> {
    const response = await api.get<RecurringTemplate>(`/recurring/${id}`);
    return response.data;
  },

  async createTemplate(data: RecurringTemplateCreateData): Promise<RecurringTemplate> {
    const response = await api.post<RecurringTemplate>('/recurring', data);
    return response.data;
  },

  async updateTemplate(
    id: number,
    data: Partial<RecurringTemplateCreateData>
  ): Promise<RecurringTemplate> {
    const response = await api.put<RecurringTemplate>(`/recurring/${id}`, data);
    return response.data;
  },

  async deleteTemplate(id: number): Promise<void> {
    await api.delete(`/recurring/${id}`);
  },

  async generateTransaction(id: number, date?: string): Promise<void> {
    await api.post(`/recurring/${id}/generate`, { date });
  },

  async generateFutureTransactions(id: number, monthsAhead: number = 12): Promise<{ message: string; count: number }> {
    const response = await api.post(`/recurring/${id}/generate-future`, { monthsAhead });
    return response.data;
  },

  async processAllTemplates(): Promise<{ message: string; processed: number; generated: number }> {
    const response = await api.post('/recurring/process-all');
    return response.data;
  },
};
