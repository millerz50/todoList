import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Todo } from "@/types/todo";

interface Props {
  todos: Todo[];
  onDelete: (id: string) => void;
  onUpdate: (id: string) => void;
}

const ToDoTable = ({ todos, onDelete, onUpdate }: Props) => {
  return (
    <div className="overflow-x-auto">
      <Table className="table-fixed w-full border border-border text-sm">
        <TableHeader>
          <TableRow className="bg-muted">
            <TableHead className="w-40 px-4 py-2">Title</TableHead>
            <TableHead className="w-64 px-4 py-2">Description</TableHead>
            <TableHead className="w-24 px-4 py-2 text-center">Days</TableHead>
            <TableHead className="w-24 px-4 py-2 text-center">
              Priority
            </TableHead>
            <TableHead className="w-32 px-4 py-2 text-center">
              Due Date
            </TableHead>
            <TableHead className="w-32 px-4 py-2 text-center">
              Created
            </TableHead>
            <TableHead className="w-24 px-4 py-2 text-center">Status</TableHead>
            <TableHead className="w-48 px-4 py-2 text-center">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {todos.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="text-center text-muted-foreground py-4">
                No tasks found.
              </TableCell>
            </TableRow>
          ) : (
            todos.map((todo) => (
              <TableRow key={todo.id} className="border-t">
                <TableCell className="px-4 py-2 break-words">
                  {todo.title}
                </TableCell>
                <TableCell className="px-4 py-2 break-words">
                  {todo.description}
                </TableCell>
                <TableCell className="px-4 py-2 text-center">
                  {todo.daysToComplete}
                </TableCell>
                <TableCell className="px-4 py-2 text-center capitalize">
                  {todo.priority}
                </TableCell>
                <TableCell className="px-4 py-2 text-center">
                  {todo.dueDate
                    ? new Date(todo.dueDate).toLocaleDateString()
                    : "—"}
                </TableCell>
                <TableCell className="px-4 py-2 text-center">
                  {new Date(todo.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="px-4 py-2 text-center">
                  {todo.completed ? "✅" : "❌"}
                </TableCell>
                <TableCell className="px-4 py-2">
                  <div className="flex justify-center gap-2">
                    <Button variant="outline" onClick={() => onUpdate(todo.id)}>
                      Update
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => onDelete(todo.id)}>
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ToDoTable;
