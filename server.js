import cors from "cors";
import express from "express";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, "data.json");

const readTodos = async () => {
  if (!fs.existsSync(DATA_PATH)) {
    await fs.writeJSON(DATA_PATH, []);
  }
  return await fs.readJSON(DATA_PATH);
};

const writeTodos = async (todos) => await fs.writeJSON(DATA_PATH, todos);

// 🕒 Simulate delay helper
const simulateDelay = (callback, ms = 1000) => setTimeout(callback, ms);

// ✅ GET all todos
app.get("/api/todos", async (req, res) => {
  const todos = await readTodos();
  simulateDelay(() => res.status(200).json(todos));
});

// ✅ POST new todo
app.post("/api/todos", async (req, res) => {
  const todos = await readTodos();
  const newTodo = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    ...req.body,
  };
  todos.push(newTodo);
  await writeTodos(todos);
  simulateDelay(() => res.status(201).json(newTodo));
});

// ✅ PUT update todo
app.put("/api/todos/:id", async (req, res) => {
  const todos = await readTodos();
  const index = todos.findIndex((todo) => todo.id === req.params.id);
  if (index === -1) {
    return simulateDelay(() =>
      res.status(404).json({ error: "Todo not found" })
    );
  }

  todos[index] = { ...todos[index], ...req.body };
  await writeTodos(todos);
  simulateDelay(() => res.status(200).json(todos[index]));
});

// ✅ DELETE todo
app.delete("/api/todos/:id", async (req, res) => {
  const todos = await readTodos();
  const updated = todos.filter((todo) => todo.id !== req.params.id);
  await writeTodos(updated);
  simulateDelay(() => res.status(204).end());
});

// ✅ Start server
app.listen(3001, () =>
  console.log("✅ API running with simulated latency on http://localhost:3001")
);
