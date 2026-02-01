import pool from '../config/database';
import {
  RecurringTemplate,
  RecurringTemplateCreateDTO,
  RecurringTemplateUpdateDTO,
} from '../models/RecurringTemplate';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class RecurringRepository {
  async findByUserId(userId: number): Promise<RecurringTemplate[]> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT r.*, c.name as category_name
       FROM recurring_templates r
       LEFT JOIN categories c ON r.category_id = c.id
       WHERE r.user_id = ?
       ORDER BY r.is_active DESC, r.created_at DESC`,
      [userId]
    );
    return rows as RecurringTemplate[];
  }

  async findById(id: number, userId: number): Promise<RecurringTemplate | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM recurring_templates WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0] as RecurringTemplate;
  }

  async create(
    userId: number,
    data: RecurringTemplateCreateDTO
  ): Promise<RecurringTemplate> {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO recurring_templates
       (user_id, category_id, type, amount, description, frequency, day_of_month, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        data.category_id || null,
        data.type,
        data.amount,
        data.description,
        data.frequency,
        data.day_of_month || null,
        data.start_date,
        data.end_date || null,
      ]
    );

    const template = await this.findById(result.insertId, userId);
    if (!template) {
      throw new Error('Failed to create recurring template');
    }

    return template;
  }

  async update(
    id: number,
    userId: number,
    data: RecurringTemplateUpdateDTO
  ): Promise<RecurringTemplate | null> {
    const fields: string[] = [];
    const values: any[] = [];

    if (data.category_id !== undefined) {
      fields.push('category_id = ?');
      values.push(data.category_id || null);
    }
    if (data.type !== undefined) {
      fields.push('type = ?');
      values.push(data.type);
    }
    if (data.amount !== undefined) {
      fields.push('amount = ?');
      values.push(data.amount);
    }
    if (data.description !== undefined) {
      fields.push('description = ?');
      values.push(data.description);
    }
    if (data.frequency !== undefined) {
      fields.push('frequency = ?');
      values.push(data.frequency);
    }
    if (data.day_of_month !== undefined) {
      fields.push('day_of_month = ?');
      values.push(data.day_of_month || null);
    }
    if (data.start_date !== undefined) {
      fields.push('start_date = ?');
      values.push(data.start_date);
    }
    if (data.end_date !== undefined) {
      fields.push('end_date = ?');
      values.push(data.end_date || null);
    }
    if (data.is_active !== undefined) {
      fields.push('is_active = ?');
      values.push(data.is_active);
    }

    if (fields.length === 0) {
      return this.findById(id, userId);
    }

    values.push(id, userId);

    await pool.execute(
      `UPDATE recurring_templates SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );

    return this.findById(id, userId);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM recurring_templates WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    return result.affectedRows > 0;
  }

  async getActiveTemplates(userId: number): Promise<RecurringTemplate[]> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM recurring_templates WHERE user_id = ? AND is_active = true',
      [userId]
    );
    return rows as RecurringTemplate[];
  }

  async getAllActiveTemplates(): Promise<RecurringTemplate[]> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM recurring_templates WHERE is_active = true'
    );
    return rows as RecurringTemplate[];
  }
}
