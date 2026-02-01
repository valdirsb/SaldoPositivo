export type CategoryType = 'income' | 'expense';

export interface Category {
  id: number;
  user_id: number;
  name: string;
  type: CategoryType;
  color: string;
  icon: string;
  created_at: Date;
  updated_at: Date;
}

export interface CategoryCreateDTO {
  name: string;
  type: CategoryType;
  color: string;
  icon: string;
}

export interface CategoryUpdateDTO {
  name?: string;
  type?: CategoryType;
  color?: string;
  icon?: string;
}
