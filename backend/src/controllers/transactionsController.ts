import { Request, Response, NextFunction } from 'express';
import { TransactionsService } from '../services/transactionsService';
import { TransactionCreateDTO, TransactionUpdateDTO } from '../models/Transaction';

const service = new TransactionsService();

export const getTransactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const month = req.query.month as string | undefined;

    const transactions = await service.getTransactions(userId, month);
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};

export const getTransaction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    const transaction = await service.getTransactionById(id, userId);
    res.json(transaction);
  } catch (error) {
    next(error);
  }
};

export const createTransaction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const data: TransactionCreateDTO = req.body;

    const transaction = await service.createTransaction(userId, data);
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

export const updateTransaction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);
    const data: TransactionUpdateDTO = req.body;

    const transaction = await service.updateTransaction(id, userId, data);
    res.json(transaction);
  } catch (error) {
    next(error);
  }
};

export const deleteTransaction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    await service.deleteTransaction(id, userId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getMonthlySummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const month = req.query.month as string | undefined;

    const summary = await service.getMonthlySummary(userId, month);
    res.json(summary);
  } catch (error) {
    next(error);
  }
};
