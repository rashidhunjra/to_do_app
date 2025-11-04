// src/context/todo.js
import { createContext, useContext } from "react";

export const TodoContext = createContext({
  tasks: [],
  addTask: () => {},
  updateTask: () => {},
  deleteTask: () => {},
  toggleTask: () => {},
  clearCompleted: () => {},
  filter: "ALL",
  setFilter: () => {},
  filteredTasks: [],
});

export const TodoProvider = TodoContext.Provider;

export default function useTodo() {
  return useContext(TodoContext);
}
