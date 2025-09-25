import ToDoDetails from "@/components/ToDoDetails";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Todo } from "@/types/todo";

interface Props {
  todo: Todo;
  onUpdate: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ToDoItem({ todo, onUpdate, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between p-2 border rounded-md">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Checkbox
            checked={todo.completed}
            onCheckedChange={() => onUpdate(todo.id)}
          />
          <span
            className={
              todo.completed ? "line-through text-muted-foreground" : ""
            }>
            {todo.title}
          </span>
        </div>
        <ToDoDetails todo={todo} />
      </div>
      <Button variant="ghost" onClick={() => onDelete(todo.id)}>
        Delete
      </Button>
    </div>
  );
}
