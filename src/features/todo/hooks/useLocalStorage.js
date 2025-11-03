//src/features/todo/hooks/useLocalStorage.js
import { useState, useEffect } from "react";

export default function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
        // ignore write errors (e.g. storage full, private mode) but log for debugging
        console.warn('Failed to write to localStorage', error);
      }
  }, [key, state]);

  return [state, setState];
}
