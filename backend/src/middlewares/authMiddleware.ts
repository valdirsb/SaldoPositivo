import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { createError } from './errorHandler';

const authService = new AuthService();

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw createError('Token não fornecido', 401);
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2) {
      throw createError('Formato de token inválido', 401);
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
      throw createError('Token mal formatado', 401);
    }

    const decoded = authService.verifyToken(token);
    (req as any).userId = decoded.userId;

    next();
  } catch (error) {
    next(error);
  }
};
