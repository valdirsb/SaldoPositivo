export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'pending' | 'paid';
export type CategoryType = 'income' | 'expense';
export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface User {
  id: number;
  email: string;
  name: string;
  created_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Category {
  id: number;
  user_id: number;
  name: string;
  type: CategoryType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: number;
  user_id: number;
  category_id: number | null;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  status: TransactionStatus;
  recurring_template_id: number | null;
  created_at: string;
  updated_at: string;
  category_name?: string;
  category_color?: string;
  category_icon?: string;
}

export interface TransactionCreateData {
  category_id?: number | null;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  status?: TransactionStatus;
}

export interface RecurringTemplate {
  id: number;
  user_id: number;
  category_id: number | null;
  type: TransactionType;
  amount: number;
  description: string;
  frequency: RecurringFrequency;
  day_of_month: number | null;
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface RecurringTemplateCreateData {
  category_id?: number;
  type: TransactionType;
  amount: number;
  description: string;
  frequency: RecurringFrequency;
  day_of_month?: number;
  start_date: string;
  end_date?: string;
  is_active?: boolean;
}

export interface MonthlySummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  paidIncome: number;
  pendingIncome: number;
  paidExpense: number;
  pendingExpense: number;
  transactionsByCategory: {
    categoryName: string;
    categoryColor: string;
    type: string;
    total: number;
  }[];
}
