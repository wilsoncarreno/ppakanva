export type KanbanStatus = 'Pending' | 'InProgress' | 'Done';

export interface KanbanTask {
  id: number;
  title: string;
  description?: string;
  status: KanbanStatus;
  createdAt: string;
}

