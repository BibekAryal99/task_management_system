export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'inProgress' | 'done';

export interface Task {
    id: string;
    title: string;
    description?: string;
    dueDate?: string; // ISO string format
    priority: Priority;
    status: Status;
}

export interface TaskInput {
    title: string;
    description?: string;
    dueDate?: string;
    priority: Priority;
    status: Status;
}