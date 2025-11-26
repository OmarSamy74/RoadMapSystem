export type PriorityLevel = 'Low' | 'Medium' | 'High';
export type StatusLevel = 'Pending' | 'In Progress' | 'Planned' | 'Completed';

export interface Task {
  id: number;
  task: string;
  priority: PriorityLevel;
  status: StatusLevel;
  owner: string;
  notes: string;
}

export const PRIORITY_ORDER: PriorityLevel[] = ["Low", "Medium", "High"];
export const STATUS_ORDER: StatusLevel[] = ["Pending", "In Progress", "Planned", "Completed"];