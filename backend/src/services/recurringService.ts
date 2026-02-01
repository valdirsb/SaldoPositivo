import { RecurringRepository } from '../repositories/recurringRepository';
import { TransactionsRepository } from '../repositories/transactionsRepository';
import {
  RecurringTemplate,
  RecurringTemplateCreateDTO,
  RecurringTemplateUpdateDTO,
} from '../models/RecurringTemplate';
import { createError } from '../middlewares/errorHandler';
import { isValidDate, isPositiveNumber } from '../utils/validators';

export class RecurringService {
  private repository: RecurringRepository;
  private transactionsRepository: TransactionsRepository;

  constructor() {
    this.repository = new RecurringRepository();
    this.transactionsRepository = new TransactionsRepository();
  }

  async getTemplates(userId: number): Promise<RecurringTemplate[]> {
    return this.repository.findByUserId(userId);
  }

  async getTemplateById(id: number, userId: number): Promise<RecurringTemplate> {
    const template = await this.repository.findById(id, userId);

    if (!template) {
      throw createError('Template não encontrado', 404);
    }

    return template;
  }

  async createTemplate(
    userId: number,
    data: RecurringTemplateCreateDTO
  ): Promise<RecurringTemplate> {
    // Validações
    if (!data.type || !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo inválido', 400);
    }

    if (!isPositiveNumber(data.amount)) {
      throw createError('Valor deve ser maior que zero', 400);
    }

    if (!data.description || data.description.trim().length === 0) {
      throw createError('Descrição é obrigatória', 400);
    }

    if (!data.frequency || !['daily', 'weekly', 'monthly', 'yearly'].includes(data.frequency)) {
      throw createError('Frequência inválida', 400);
    }

    // Validar day_of_month para recorrências mensais
    if (data.frequency === 'monthly') {
      if (!data.day_of_month || data.day_of_month < 1 || data.day_of_month > 31) {
        throw createError('Para recorrência mensal, o dia do mês deve estar entre 1 e 31', 400);
      }
    }

    if (!isValidDate(data.start_date)) {
      throw createError('Data de início inválida', 400);
    }

    if (data.end_date && !isValidDate(data.end_date)) {
      throw createError('Data de término inválida', 400);
    }

    if (data.end_date && new Date(data.end_date) < new Date(data.start_date)) {
      throw createError('Data de término deve ser posterior à data de início', 400);
    }

    return this.repository.create(userId, data);
  }

  async updateTemplate(
    id: number,
    userId: number,
    data: RecurringTemplateUpdateDTO
  ): Promise<RecurringTemplate> {
    // Verificar se template existe
    await this.getTemplateById(id, userId);

    // Validações
    if (data.type && !['income', 'expense'].includes(data.type)) {
      throw createError('Tipo inválido', 400);
    }

    if (data.amount !== undefined && !isPositiveNumber(data.amount)) {
      throw createError('Valor deve ser maior que zero', 400);
    }

    if (data.description !== undefined && data.description.trim().length === 0) {
      throw createError('Descrição não pode ser vazia', 400);
    }

    if (data.frequency && !['daily', 'weekly', 'monthly', 'yearly'].includes(data.frequency)) {
      throw createError('Frequência inválida', 400);
    }

    // Validar day_of_month para recorrências mensais
    if (data.frequency === 'monthly' && data.day_of_month !== undefined) {
      if (data.day_of_month < 1 || data.day_of_month > 31) {
        throw createError('Para recorrência mensal, o dia do mês deve estar entre 1 e 31', 400);
      }
    }

    if (data.start_date && !isValidDate(data.start_date)) {
      throw createError('Data de início inválida', 400);
    }

    if (data.end_date && !isValidDate(data.end_date)) {
      throw createError('Data de término inválida', 400);
    }

    const updated = await this.repository.update(id, userId, data);
    if (!updated) {
      throw createError('Erro ao atualizar template', 500);
    }

    return updated;
  }

  async deleteTemplate(id: number, userId: number): Promise<void> {
    // Verificar se template existe
    await this.getTemplateById(id, userId);

    const deleted = await this.repository.delete(id, userId);
    if (!deleted) {
      throw createError('Erro ao deletar template', 500);
    }
  }

  async generateTransaction(id: number, userId: number, targetDate?: string): Promise<void> {
    const template = await this.getTemplateById(id, userId);

    if (!template.is_active) {
      throw createError('Template está inativo', 400);
    }

    const date = targetDate || new Date().toISOString().split('T')[0];

    await this.transactionsRepository.create(userId, {
      category_id: template.category_id || undefined,
      type: template.type,
      amount: template.amount,
      description: template.description,
      date: date,
    });
  }

  /**
   * Calcula a próxima data de ocorrência baseada na frequência
   */
  private calculateNextDate(currentDate: Date, frequency: string, dayOfMonth?: number | null): Date {
    const next = new Date(currentDate);

    switch (frequency) {
      case 'daily':
        next.setDate(next.getDate() + 1);
        break;
      case 'weekly':
        next.setDate(next.getDate() + 7);
        break;
      case 'monthly':
        if (dayOfMonth) {
          // Avança para o próximo mês
          next.setMonth(next.getMonth() + 1);
          // Define o dia do mês
          next.setDate(Math.min(dayOfMonth, this.getDaysInMonth(next.getFullYear(), next.getMonth())));
        } else {
          next.setMonth(next.getMonth() + 1);
        }
        break;
      case 'yearly':
        next.setFullYear(next.getFullYear() + 1);
        break;
    }

    return next;
  }

  /**
   * Retorna o número de dias no mês
   */
  private getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
  }

  /**
   * Gera transações futuras baseadas no template
   * @param id ID do template
   * @param userId ID do usuário
   * @param monthsAhead Quantos meses à frente gerar (padrão: 12)
   */
  async generateFutureTransactions(id: number, userId: number, monthsAhead: number = 12): Promise<number> {
    const template = await this.getTemplateById(id, userId);

    if (!template.is_active) {
      throw createError('Template está inativo', 400);
    }

    const startDate = new Date(template.start_date);
    const endDate = template.end_date ? new Date(template.end_date) : null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Data limite para gerar transações (hoje + monthsAhead meses)
    const limitDate = new Date(today);
    limitDate.setMonth(limitDate.getMonth() + monthsAhead);

    let currentDate = new Date(startDate);
    let generatedCount = 0;

    // Se a data inicial é no passado, começar de hoje
    if (currentDate < today) {
      currentDate = new Date(today);

      // Para recorrência mensal, ajustar para o dia correto do mês
      if (template.frequency === 'monthly' && template.day_of_month) {
        currentDate.setDate(Math.min(template.day_of_month, this.getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth())));
      }
    }

    while (currentDate <= limitDate) {
      // Verificar se não ultrapassou a data de término do template
      if (endDate && currentDate > endDate) {
        break;
      }

      // Gerar transação
      const dateStr = currentDate.toISOString().split('T')[0];

      await this.transactionsRepository.create(userId, {
        category_id: template.category_id || undefined,
        type: template.type,
        amount: template.amount,
        description: template.description,
        date: dateStr,
      });

      generatedCount++;
      currentDate = this.calculateNextDate(currentDate, template.frequency, template.day_of_month);
    }

    return generatedCount;
  }

  /**
   * Processa todos os templates ativos e gera transações pendentes
   * Este método pode ser chamado periodicamente (cron job)
   */
  async processAllActiveTemplates(): Promise<{ processed: number; generated: number }> {
    const templates = await this.repository.getAllActiveTemplates();

    let processedCount = 0;
    let generatedCount = 0;

    for (const template of templates) {
      try {
        const generated = await this.generateFutureTransactions(template.id, template.user_id, 3);
        processedCount++;
        generatedCount += generated;
      } catch (error) {
        console.error(`Erro ao processar template ${template.id}:`, error);
      }
    }

    return { processed: processedCount, generated: generatedCount };
  }
}
