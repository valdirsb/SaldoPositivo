import { Request, Response, NextFunction } from 'express';
import { CategoriesService } from '../services/categoriesService';
import { CategoryCreateDTO, CategoryUpdateDTO } from '../models/Category';

const service = new CategoriesService();

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const categories = await service.getCategories(userId);
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const getCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    const category = await service.getCategoryById(id, userId);
    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const data: CategoryCreateDTO = req.body;

    const category = await service.createCategory(userId, data);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);
    const data: CategoryUpdateDTO = req.body;

    const category = await service.updateCategory(id, userId, data);
    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const id = parseInt(req.params.id);

    await service.deleteCategory(id, userId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
