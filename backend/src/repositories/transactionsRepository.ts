import pool from '../config/database';
import {
  Transaction,
  TransactionCreateDTO,
  TransactionUpdateDTO,
  TransactionWithCategory,
} from '../models/Transaction';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class TransactionsRepository {
  async findByUserId(
    userId: number,
    month?: string
  ): Promise<TransactionWithCategory[]> {
    let query = `
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = ?
    `;

    const params: any[] = [userId];

    if (month) {
      query += ` AND DATE_FORMAT(t.date, '%Y-%m') = ?`;
      params.push(month);
    }

    query += ` ORDER BY t.date DESC, t.created_at DESC`;

    const [rows] = await pool.execute<RowDataPacket[]>(query, params);
    return rows as TransactionWithCategory[];
  }

  async findById(id: number, userId: number): Promise<TransactionWithCategory | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.id = ? AND t.user_id = ?
    `,
      [id, userId]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0] as TransactionWithCategory;
  }

  async create(
    userId: number,
    data: TransactionCreateDTO
  ): Promise<TransactionWithCategory> {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO transactions (user_id, category_id, type, amount, description, date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        data.category_id || null,
        data.type,
        data.amount,
        data.description,
        data.date,
        data.status || 'pending'
      ]
    );

    const transaction = await this.findById(result.insertId, userId);
    if (!transaction) {
      throw new Error('Failed to create transaction');
    }

    return transaction;
  }

  async update(
    id: number,
    userId: number,
    data: TransactionUpdateDTO
  ): Promise<TransactionWithCategory | null> {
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
    if (data.date !== undefined) {
      fields.push('date = ?');
      values.push(data.date);
    }
    if (data.status !== undefined) {
      fields.push('status = ?');
      values.push(data.status);
    }

    if (fields.length === 0) {
      return this.findById(id, userId);
    }

    values.push(id, userId);

    await pool.execute(
      `UPDATE transactions SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );

    return this.findById(id, userId);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    return result.affectedRows > 0;
  }

  async getMonthlySummary(userId: number, month: string) {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `
      SELECT
        type,
        COALESCE(SUM(amount), 0) as total
      FROM transactions
      WHERE user_id = ? AND DATE_FORMAT(date, '%Y-%m') = ?
      GROUP BY type
    `,
      [userId, month]
    );

    // Buscar totais por status
    const [statusRows] = await pool.execute<RowDataPacket[]>(
      `
      SELECT
        type,
        status,
        COALESCE(SUM(amount), 0) as total
      FROM transactions
      WHERE user_id = ? AND DATE_FORMAT(date, '%Y-%m') = ?
      GROUP BY type, status
    `,
      [userId, month]
    );

    const summary = {
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
      paidIncome: 0,
      pendingIncome: 0,
      paidExpense: 0,
      pendingExpense: 0,
    };

    rows.forEach((row: any) => {
      if (row.type === 'income') {
        summary.totalIncome = parseFloat(row.total);
      } else if (row.type === 'expense') {
        summary.totalExpense = parseFloat(row.total);
      }
    });

    statusRows.forEach((row: any) => {
      const amount = parseFloat(row.total);
      if (row.type === 'income' && row.status === 'paid') {
        summary.paidIncome = amount;
      } else if (row.type === 'income' && row.status === 'pending') {
        summary.pendingIncome = amount;
      } else if (row.type === 'expense' && row.status === 'paid') {
        summary.paidExpense = amount;
      } else if (row.type === 'expense' && row.status === 'pending') {
        summary.pendingExpense = amount;
      }
    });

    // Saldo calculado apenas com valores pagos (receitas pagas - despesas pagas)
    summary.balance = summary.paidIncome - summary.paidExpense;

    return summary;
  }

  async getByCategory(userId: number, month: string) {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `
      SELECT
        c.name as categoryName,
        c.color as categoryColor,
        t.type,
        COALESCE(SUM(t.amount), 0) as total
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = ? AND DATE_FORMAT(t.date, '%Y-%m') = ?
      GROUP BY t.category_id, c.name, c.color, t.type
      HAVING total > 0
      ORDER BY total DESC
    `,
      [userId, month]
    );

    return rows;
  }
}
