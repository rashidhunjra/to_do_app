//src/features/todo/index.js
export { TodoProvider } from "./TodoProvider";
export { TodoContext } from "./TodoContext";
export { default as useLocalStorage } from "./hooks/useLocalStorage";

// convenient hook re-export for components
import { useTodoContext } from "./TodoContext";
export function useTodo() {
  return useTodoContext();
}
