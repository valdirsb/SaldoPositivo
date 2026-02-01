import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { RecurringTemplate, RecurringTemplateCreateData } from '@/types';
import { recurringService } from '@/services/recurringService';

export const useRecurringStore = defineStore('recurring', () => {
  const templates = ref<RecurringTemplate[]>([]);
  const loading = ref(false);

  const fetchTemplates = async () => {
    loading.value = true;
    try {
      templates.value = await recurringService.getTemplates();
    } finally {
      loading.value = false;
    }
  };

  const createTemplate = async (data: RecurringTemplateCreateData): Promise<RecurringTemplate> => {
    const template = await recurringService.createTemplate(data);
    await fetchTemplates();
    return template;
  };

  const updateTemplate = async (
    id: number,
    data: Partial<RecurringTemplateCreateData>
  ): Promise<RecurringTemplate> => {
    const template = await recurringService.updateTemplate(id, data);
    await fetchTemplates();
    return template;
  };

  const deleteTemplate = async (id: number): Promise<void> => {
    await recurringService.deleteTemplate(id);
    await fetchTemplates();
  };

  const generateTransaction = async (id: number, date?: string): Promise<void> => {
    await recurringService.generateTransaction(id, date);
  };

  const generateFutureTransactions = async (id: number, monthsAhead: number = 12): Promise<{ message: string; count: number }> => {
    return await recurringService.generateFutureTransactions(id, monthsAhead);
  };

  const processAllTemplates = async (): Promise<{ message: string; processed: number; generated: number }> => {
    return await recurringService.processAllTemplates();
  };

  return {
    templates,
    loading,
    fetchTemplates,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    generateTransaction,
    generateFutureTransactions,
    processAllTemplates,
  };
});
