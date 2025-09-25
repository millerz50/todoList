import { toast } from "@/components/ui/use-toast";
import type { NewTodo, Todo } from "@/types/todo";
import axios from "axios";

const API_URL = "http://localhost:3001/api/todos";

export async function createTodo(todo: NewTodo): Promise<Todo> {
  try {
    const response = await axios.post(API_URL, todo);
    toast.success("Task added successfully");
    return response.data;
  } catch (error) {
    toast.error("Error adding task. Please try again.");
    throw error;
  }
}

export async function updateTodo(
  id: string,
  updates: Partial<Todo>
): Promise<void> {
  try {
    await axios.put(`${API_URL}/${id}`, updates);
    toast.success("Task updated");
  } catch {
    toast.error("Error updating task");
  }
}

export async function deleteTodo(id: string): Promise<void> {
  try {
    await axios.delete(`${API_URL}/${id}`);
    toast.success("Task deleted");
  } catch {
    toast.error("Error deleting task");
  }
}
