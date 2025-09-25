import type { Todo } from "@/types/todo";

export default function ToDoDetails({ todo }: { todo: Todo }) {
  return (
    <div className="text-sm text-muted-foreground">
      <p>{todo.description}</p>
      <p>Days: {todo.daysToComplete}</p>
      <p className="capitalize">Priority: {todo.priority}</p>
      <p>
        Due: {todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : "—"}
      </p>
      <p>Created: {new Date(todo.createdAt).toLocaleDateString()}</p>
    </div>
  );
}
