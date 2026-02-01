export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'pending' | 'paid';

export interface Transaction {
  id: number;
  user_id: number;
  category_id: number | null;
  type: TransactionType;
  amount: number;
  description: string;
  date: Date;
  status: TransactionStatus;
  recurring_template_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface TransactionCreateDTO {
  category_id?: number;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  status?: TransactionStatus;
}

export interface TransactionUpdateDTO {
  category_id?: number;
  type?: TransactionType;
  amount?: number;
  description?: string;
  date?: string;
  status?: TransactionStatus;
}

export interface TransactionWithCategory extends Transaction {
  category_name?: string;
  category_color?: string;
  category_icon?: string;
}
