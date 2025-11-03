import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { TodoProvider } from "./features/todo/TodoProvider";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TodoProvider>
      <App />
    </TodoProvider>
  </React.StrictMode>
);
