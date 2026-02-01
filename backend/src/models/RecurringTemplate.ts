export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type RecurringType = 'income' | 'expense';

export interface RecurringTemplate {
  id: number;
  user_id: number;
  category_id: number | null;
  type: RecurringType;
  amount: number;
  description: string;
  frequency: RecurringFrequency;
  day_of_month: number | null;
  start_date: Date;
  end_date: Date | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface RecurringTemplateCreateDTO {
  category_id?: number;
  type: RecurringType;
  amount: number;
  description: string;
  frequency: RecurringFrequency;
  day_of_month?: number;
  start_date: string;
  end_date?: string;
}

export interface RecurringTemplateUpdateDTO {
  category_id?: number;
  type?: RecurringType;
  amount?: number;
  description?: string;
  frequency?: RecurringFrequency;
  day_of_month?: number;
  start_date?: string;
  end_date?: string;
  is_active?: boolean;
}
