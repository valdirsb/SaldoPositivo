import pool from '../config/database';
import { Category, CategoryCreateDTO, CategoryUpdateDTO } from '../models/Category';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class CategoriesRepository {
  async findByUserId(userId: number): Promise<Category[]> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC',
      [userId]
    );
    return rows as Category[];
  }

  async findById(id: number, userId: number): Promise<Category | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0] as Category;
  }

  async create(userId: number, data: CategoryCreateDTO): Promise<Category> {
    const [result] = await pool.execute<ResultSetHeader>(
      'INSERT INTO categories (user_id, name, type, color, icon) VALUES (?, ?, ?, ?, ?)',
      [userId, data.name, data.type, data.color, data.icon]
    );

    const category = await this.findById(result.insertId, userId);
    if (!category) {
      throw new Error('Failed to create category');
    }

    return category;
  }

  async update(
    id: number,
    userId: number,
    data: CategoryUpdateDTO
  ): Promise<Category | null> {
    const fields: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) {
      fields.push('name = ?');
      values.push(data.name);
    }
    if (data.type !== undefined) {
      fields.push('type = ?');
      values.push(data.type);
    }
    if (data.color !== undefined) {
      fields.push('color = ?');
      values.push(data.color);
    }
    if (data.icon !== undefined) {
      fields.push('icon = ?');
      values.push(data.icon);
    }

    if (fields.length === 0) {
      return this.findById(id, userId);
    }

    values.push(id, userId);

    await pool.execute(
      `UPDATE categories SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );

    return this.findById(id, userId);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    return result.affectedRows > 0;
  }

  async createDefaultCategories(userId: number): Promise<void> {
    const defaultCategories = [
      // Categorias de Despesas
      { name: 'Alimentação', type: 'expense', color: '#EF4444', icon: 'utensils' },
      { name: 'Transporte', type: 'expense', color: '#F59E0B', icon: 'car' },
      { name: 'Moradia', type: 'expense', color: '#10B981', icon: 'home' },
      { name: 'Saúde', type: 'expense', color: '#3B82F6', icon: 'heart' },
      { name: 'Educação', type: 'expense', color: '#8B5CF6', icon: 'book' },
      { name: 'Lazer', type: 'expense', color: '#EC4899', icon: 'gamepad' },
      { name: 'Vestuário', type: 'expense', color: '#6366F1', icon: 'shirt' },
      { name: 'Outros', type: 'expense', color: '#6B7280', icon: 'tag' },
      // Categorias de Receitas
      { name: 'Salário', type: 'income', color: '#10B981', icon: 'briefcase' },
      { name: 'Freelance', type: 'income', color: '#3B82F6', icon: 'laptop' },
      { name: 'Investimentos', type: 'income', color: '#8B5CF6', icon: 'trending-up' },
      { name: 'Outros', type: 'income', color: '#6B7280', icon: 'tag' },
    ];

    for (const category of defaultCategories) {
      await this.create(userId, category as CategoryCreateDTO);
    }
  }
}
