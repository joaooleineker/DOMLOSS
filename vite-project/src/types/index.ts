export const FoodCategory = {
  GRAINS: 'grãos',
  PROTEIN: 'proteina',
  VEGETABLES: 'verduras'
} as const;

export const GoalStatus = {
  IN_PROGRESS: 'em andamento',
  COMPLETED: 'concluida',
  FAILED: 'falhada'
} as const;

export const UserRole = {
  ADMIN: 'admin',
  OPERATOR: 'operator'
} as const;

export type FoodCategory = typeof FoodCategory[keyof typeof FoodCategory];
export type GoalStatus = typeof GoalStatus[keyof typeof GoalStatus];
export type UserRole = typeof UserRole[keyof typeof UserRole];

export interface User {
  id: string;
  login: string;
  role: UserRole;
}

export interface Waste {
  id: string;
  category: FoodCategory;
  weight: number;
  date: string;
}

export interface Goal {
  id: string;
  specification: string;
  status: GoalStatus;
  startDate: string;
  endDate: string;
  responsible: User;
}

export interface WasteByCategory {
  category: FoodCategory;
  totalWeight: number;
}

export interface DailyWaste {
  date: string;
  totalWeight: number;
}