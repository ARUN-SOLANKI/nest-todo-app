export interface Todo {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum SORT {
  ASC = 'ASC',
  DESC = 'DESC',
}
