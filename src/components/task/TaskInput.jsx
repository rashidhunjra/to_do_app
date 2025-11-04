// src/components/task/TaskInput.jsx
import React, { useState } from "react";
import useTodo from "../../context/todo";

export default function TaskInput() {
  const [title, setTitle] = useState("");
  const { addTask } = useTodo();

  function submit(e) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    addTask(value);
    setTitle("");
  }

  return (
    <form onSubmit={submit} className="flex gap-2 ">
      <input
        name="title"
        aria-label="Task title"
        autoComplete="off"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task"
        className="
          flex-1
          border-2 border-gray-400
          rounded
          px-3 py-2 text-sm
          focus:border-lime-900 focus:ring-0 focus:outline-none
        "
      />
      <button
        type="submit"
        className="px-3 py-2 bg-gray-800 text-white rounded text-sm active:scale-95"
      >
        Add
      </button>
    </form>
  );
}
