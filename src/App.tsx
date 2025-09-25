import "@/App.css";
import AddToDoForm from "@/components/AddToDoForm";
import EditToDoModal from "@/components/EditToDoModal";
import { Spinner } from "@/components/Spinner";
import ToDoList from "@/components/ToDoList";
import { toast } from "@/components/ui/use-toast";
import { createTodo, deleteTodo, updateTodo } from "@/lib/api/todos";
import type { NewTodo, Todo } from "@/types/todo";
import axios from "axios";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3001/api/todos";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // ✅ Fetch todos on mount
  useEffect(() => {
    setLoading(true);
    axios
      .get(API_URL)
      .then((res) => setTodos(res.data))
      .catch(() => toast.error("Failed to fetch todos"))
      .finally(() => setLoading(false));
  }, []);

  // ✅ Add new todo
  const handleAdd = async (todoData: NewTodo) => {
    setLoading(true);
    try {
      const newTodo = await createTodo(todoData);
      setTodos((prev) => [...prev, newTodo]);
    } catch {
      toast.error("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete todo
  const handleDelete = async (id: string) => {
    setLoading(true);
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch {
      toast.error("Failed to delete task");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update todo
  const handleUpdate = async (updatedTodo: Todo) => {
    setLoading(true);
    try {
      await updateTodo(updatedTodo.id, updatedTodo);
      setTodos((prev) =>
        prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
      );
    } catch {
      toast.error("Failed to update task");
    } finally {
      setLoading(false);
      setEditingTodo(null);
    }
  };

  return (
    <main className="max-w-3xl mx-auto mt-10 p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center sm:text-left">
        Netspace To-Do List
      </h1>

      <AddToDoForm onAdd={handleAdd} />

      {loading ? (
        <Spinner />
      ) : (
        <ToDoList
          todos={todos}
          onUpdate={(todo) => setEditingTodo(todo)}
          onDelete={handleDelete}
        />
      )}

      {editingTodo && (
        <EditToDoModal
          todo={editingTodo}
          onClose={() => setEditingTodo(null)}
          onSave={handleUpdate}
        />
      )}
    </main>
  );
}
