// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import { TodoProvider } from "./context/todo";
import Home from "./pages/Home";

function createTask(title) {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
    title,
    completed: false,
  };
}

export default function App() {
  const STORAGE_KEY = "todo_tasks";

  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn("Failed to write to localStorage", error);
    }
  }, [tasks]);

  const [filter, setFilter] = useState("ALL");

  function addTask(title) {
    const t = createTask(title);
    setTasks((s) => [t, ...s]);
  }

  function updateTask(id, patch) {
    setTasks((s) => s.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }

  function deleteTask(id) {
    setTasks((s) => s.filter((t) => t.id !== id));
  }

  function toggleTask(id) {
    setTasks((s) =>
      s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function clearCompleted() {
    setTasks((s) => s.filter((t) => !t.completed));
  }

  const filteredTasks = useMemo(() => {
    if (filter === "ACTIVE") return tasks.filter((t) => !t.completed);
    if (filter === "COMPLETED") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const todoValue = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    clearCompleted,
    filter,
    setFilter,
    filteredTasks,
  };

  return (
    <TodoProvider value={todoValue}>
      <Home />
    </TodoProvider>
  );
}
