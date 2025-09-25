import type { Todo } from "@/types/todo";
import ToDoItem from "./ToDoItem";

interface Props {
  todos: Todo[];
  onUpdate: (updatedTodo: Todo) => void;
  onDelete: (id: string) => void;
}

export default function ToDoList({ todos, onUpdate, onDelete }: Props) {
  return (
    <div className="space-y-2 mt-4">
      {todos.length === 0 ? (
        <p className="text-muted-foreground text-sm">No tasks found.</p>
      ) : (
        todos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            onUpdate={() => onUpdate({ ...todo, completed: !todo.completed })}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
