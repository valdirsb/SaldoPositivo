import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Category } from '@/types';
import { categoriesService } from '@/services/categoriesService';

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref<Category[]>([]);
  const loading = ref(false);

  const incomeCategories = computed(() =>
    categories.value.filter((cat) => cat.type === 'income')
  );

  const expenseCategories = computed(() =>
    categories.value.filter((cat) => cat.type === 'expense')
  );

  const fetchCategories = async () => {
    loading.value = true;
    try {
      categories.value = await categoriesService.getCategories();
    } finally {
      loading.value = false;
    }
  };

  const createCategory = async (data: {
    name: string;
    type: 'income' | 'expense';
    color: string;
    icon: string;
  }): Promise<Category> => {
    const category = await categoriesService.createCategory(data);
    await fetchCategories();
    return category;
  };

  const updateCategory = async (
    id: number,
    data: Partial<{ name: string; type: 'income' | 'expense'; color: string; icon: string }>
  ): Promise<Category> => {
    const category = await categoriesService.updateCategory(id, data);
    await fetchCategories();
    return category;
  };

  const deleteCategory = async (id: number): Promise<void> => {
    await categoriesService.deleteCategory(id);
    await fetchCategories();
  };

  const getCategoryById = (id: number): Category | undefined => {
    return categories.value.find((cat) => cat.id === id);
  };

  return {
    categories,
    incomeCategories,
    expenseCategories,
    loading,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
  };
});
