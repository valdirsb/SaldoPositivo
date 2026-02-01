import { CategoriesRepository } from '../repositories/categoriesRepository';
import { Category, CategoryCreateDTO, CategoryUpdateDTO } from '../models/Category';
import { createError } from '../middlewares/errorHandler';

export class CategoriesService {
  private repository: CategoriesRepository;

  constructor() {
    this.repository = new CategoriesRepository();
  }

  async getCategories(userId: number): Promise<Category[]> {
    return this.repository.findByUserId(userId);
  }

  async getCategoryById(id: number, userId: number): Promise<Category> {
    const category = await this.repository.findById(id, userId);

    if (!category) {
      throw createError('Categoria não encontrada', 404);
    }

    return category;
  }

  async createCategory(userId: number, data: CategoryCreateDTO): Promise<Category> {
    // Validações
    if (!data.name || data.name.trim().length === 0) {
      throw createError('Nome da categoria é obrigatório', 400);
    }

    if (!data.type || !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo de categoria inválido', 400);
    }

    if (!data.color || !/^#[0-9A-F]{6}$/i.test(data.color)) {
      throw createError('Cor inválida. Use formato hexadecimal (#RRGGBB)', 400);
    }

    if (!data.icon || data.icon.trim().length === 0) {
      throw createError('Ícone é obrigatório', 400);
    }

    return this.repository.create(userId, data);
  }

  async updateCategory(
    id: number,
    userId: number,
    data: CategoryUpdateDTO
  ): Promise<Category> {
    // Verificar se categoria existe
    await this.getCategoryById(id, userId);

    // Validações
    if (data.name !== undefined && data.name.trim().length === 0) {
      throw createError('Nome da categoria não pode ser vazio', 400);
    }

    if (data.type && !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo de categoria inválido', 400);
    }

    if (data.color && !/^#[0-9A-F]{6}$/i.test(data.color)) {
      throw createError('Cor inválida. Use formato hexadecimal (#RRGGBB)', 400);
    }

    if (data.icon !== undefined && data.icon.trim().length === 0) {
      throw createError('Ícone não pode ser vazio', 400);
    }

    const updated = await this.repository.update(id, userId, data);
    if (!updated) {
      throw createError('Erro ao atualizar categoria', 500);
    }

    return updated;
  }

  async deleteCategory(id: number, userId: number): Promise<void> {
    // Verificar se categoria existe
    await this.getCategoryById(id, userId);

    const deleted = await this.repository.delete(id, userId);
    if (!deleted) {
      throw createError('Erro ao deletar categoria', 500);
    }
  }

  async createDefaultCategories(userId: number): Promise<void> {
    await this.repository.createDefaultCategories(userId);
  }
}
