import { TransactionsRepository } from '../repositories/transactionsRepository';
import {
  TransactionCreateDTO,
  TransactionUpdateDTO,
  TransactionWithCategory,
} from '../models/Transaction';
import { createError } from '../middlewares/errorHandler';
import { isValidDate, isPositiveNumber } from '../utils/validators';

export class TransactionsService {
  private repository: TransactionsRepository;

  constructor() {
    this.repository = new TransactionsRepository();
  }

  async getTransactions(userId: number, month?: string): Promise<TransactionWithCategory[]> {
    // Validar formato do mês se fornecido
    if (month && !/^\d{4}-\d{2}$/.test(month)) {
      throw createError('Formato de mês inválido. Use YYYY-MM', 400);
    }

    return this.repository.findByUserId(userId, month);
  }

  async getTransactionById(id: number, userId: number): Promise<TransactionWithCategory> {
    const transaction = await this.repository.findById(id, userId);

    if (!transaction) {
      throw createError('Transação não encontrada', 404);
    }

    return transaction;
  }

  async createTransaction(
    userId: number,
    data: TransactionCreateDTO
  ): Promise<TransactionWithCategory> {
    // Validações
    if (!data.type || !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo de transação inválido', 400);
    }

    if (!isPositiveNumber(data.amount)) {
      throw createError('Valor deve ser maior que zero', 400);
    }

    if (!data.description || data.description.trim().length === 0) {
      throw createError('Descrição é obrigatória', 400);
    }

    if (!isValidDate(data.date)) {
      throw createError('Data inválida', 400);
    }

    return this.repository.create(userId, data);
  }

  async updateTransaction(
    id: number,
    userId: number,
    data: TransactionUpdateDTO
  ): Promise<TransactionWithCategory> {
    // Verificar se transação existe
    await this.getTransactionById(id, userId);

    // Validações
    if (data.type && !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo de transação inválido', 400);
    }

    if (data.amount !== undefined && !isPositiveNumber(data.amount)) {
      throw createError('Valor deve ser maior que zero', 400);
    }

    if (data.description !== undefined && data.description.trim().length === 0) {
      throw createError('Descrição não pode ser vazia', 400);
    }

    if (data.date && !isValidDate(data.date)) {
      throw createError('Data inválida', 400);
    }

    const updated = await this.repository.update(id, userId, data);
    if (!updated) {
      throw createError('Erro ao atualizar transação', 500);
    }

    return updated;
  }

  async deleteTransaction(id: number, userId: number): Promise<void> {
    // Verificar se transação existe
    await this.getTransactionById(id, userId);

    const deleted = await this.repository.delete(id, userId);
    if (!deleted) {
      throw createError('Erro ao deletar transação', 500);
    }
  }

  async getMonthlySummary(userId: number, month?: string) {
    // Se mês não fornecido, usar mês atual
    const targetMonth = month || new Date().toISOString().slice(0, 7);

    // Validar formato
    if (!/^\d{4}-\d{2}$/.test(targetMonth)) {
      throw createError('Formato de mês inválido. Use YYYY-MM', 400);
    }

    const summary = await this.repository.getMonthlySummary(userId, targetMonth);
    const byCategory = await this.repository.getByCategory(userId, targetMonth);

    return {
      ...summary,
      transactionsByCategory: byCategory,
    };
  }
}
