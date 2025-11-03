//src/features/todo/TodoContext.jsx
import React from "react";

export const TodoContext = React.createContext(null);

export function useTodoContext() {
  const ctx = React.useContext(TodoContext);
  if (!ctx) throw new Error("useTodo must be used inside TodoProvider");
  return ctx;
}
