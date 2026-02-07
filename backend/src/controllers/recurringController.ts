import { Request, Response, NextFunction } from 'express';
import { RecurringService } from '../services/recurringService';
import {
  RecurringTemplateCreateDTO,
  RecurringTemplateUpdateDTO,
} from '../models/RecurringTemplate';

const service = new RecurringService();

export const getTemplates = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const templates = await service.getTemplates(userId);
    res.json(templates);
  } catch (error) {
    next(error);
  }
};

export const getTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    const template = await service.getTemplateById(id, userId);
    res.json(template);
  } catch (error) {
    next(error);
  }
};

export const createTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const data: RecurringTemplateCreateDTO = req.body;

    const template = await service.createTemplate(userId, data);
    res.status(201).json(template);
  } catch (error) {
    next(error);
  }
};

export const updateTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);
    const data: RecurringTemplateUpdateDTO = req.body;

    const template = await service.updateTemplate(id, userId, data);
    res.json(template);
  } catch (error) {
    next(error);
  }
};

export const deleteTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    await service.deleteTemplate(id, userId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const generateTransaction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);
    const { date } = req.body;

    await service.generateTransaction(id, userId, date);
    res.json({ message: 'Transação gerada com sucesso' });
  } catch (error) {
    next(error);
  }
};

export const generateFutureTransactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);
    const { monthsAhead = 12 } = req.body;

    const count = await service.generateFutureTransactions(id, userId, monthsAhead);
    res.json({
      message: `${count} transação(ões) gerada(s) com sucesso`,
      count
    });
  } catch (error) {
    next(error);
  }
};

export const processAllTemplates = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await service.processAllActiveTemplates();
    res.json({
      message: 'Templates processados com sucesso',
      ...result
    });
  } catch (error) {
    next(error);
  }
};
