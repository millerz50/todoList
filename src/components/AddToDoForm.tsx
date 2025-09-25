import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { NewTodo } from "@/types/todo";
import { useState } from "react";

interface Props {
  onAdd: (todo: NewTodo) => void;
}

const AddToDoForm = ({ onAdd }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const [daysToComplete, setDaysToComplete] = useState(1);
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      completed,
      daysToComplete,
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
    });

    setTitle("");
    setDescription("");
    setCompleted(false);
    setDaysToComplete(1);
    setPriority("medium");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-1">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="grid gap-1">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid gap-1">
        <Label htmlFor="days">Days to Complete</Label>
        <Input
          id="days"
          type="number"
          min={1}
          value={daysToComplete}
          onChange={(e) => setDaysToComplete(Number(e.target.value))}
        />
      </div>

      <div className="grid gap-1">
        <Label htmlFor="priority">Priority</Label>
        <select
          id="priority"
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          className="border rounded px-2 py-1">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="grid gap-1">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="completed"
          checked={completed}
          onCheckedChange={(checked) => setCompleted(checked === true)}
        />
        <Label htmlFor="completed">Completed</Label>
      </div>

      <Button type="submit">Add Task</Button>
    </form>
  );
};

export default AddToDoForm;
