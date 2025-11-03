//src/features/todo/TodoProvider.jsx
import React from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { createTask } from "./todoUtils";
import { TodoContext } from "./TodoContext";

const STORAGE_KEY = "todo_tasks";

export function TodoProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, []);
  const [filter, setFilter] = React.useState("ALL");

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

  const filteredTasks = React.useMemo(() => {
    if (filter === "ACTIVE") return tasks.filter((t) => !t.completed);
    if (filter === "COMPLETED") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const value = {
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

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
