export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  daysToComplete: number;
  priority: "low" | "medium" | "high";
  dueDate?: string;
  createdAt: string;
}

export type NewTodo = Omit<Todo, "id" | "createdAt">;
