import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { UserCreateDTO } from '../models/User';

const authService = new AuthService();

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userData: UserCreateDTO = req.body;
    const result = await authService.register(userData);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = (req as any).userId;
    const user = await authService.getUserById(userId);

    if (!user) {
      res.status(404).json({ error: { message: 'Usuário não encontrado' } });
      return;
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};
