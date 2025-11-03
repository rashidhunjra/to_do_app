//src/feature/todo/todoUtils.js
export function createTask(title) {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
    title,
    completed: false,
  };
}
