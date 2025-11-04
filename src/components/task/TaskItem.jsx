// src/components/task/TaskItem.jsx
import React, { useState, useEffect, useRef } from "react";
import useTodo from "../../context/todo";

export default function TaskItem({ task }) {
  const { toggleTask, updateTask, deleteTask } = useTodo();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const inputRef = useRef(null);

  // keep local title in sync if the task prop changes
  useEffect(() => {
    setTitle(task.title);
  }, [task.title]);

  // autofocus when entering edit mode
  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function save() {
    const val = title.trim();
    if (!val) return;
    updateTask(task.id, { title: val });
    setEditing(false);
  }

  function cancelEdit() {
    setTitle(task.title);
    setEditing(false);
  }

  // Disable editing if task is already complete
  const canEdit = !task.completed;

  function onKeyDown(e) {
    if (e.key === "Enter") {
      save();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  }

  return (
    <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 rounded border bg-white shadow-sm">
      {/* Left section: checkbox + title */}
      <div className="flex items-start sm:items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-4 h-4 mt-0"
          aria-label={`Mark ${task.title} as ${
            task.completed ? "incomplete" : "complete"
          }`}
        />

        <div className="flex-1">
          {editing && canEdit ? (
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                ref={inputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Edit task title"
                className="flex-1 border rounded px-2 py-1 text-sm w-full"
              />
              <button
                onClick={save}
                disabled={title.trim() === ""}
                className="px-3 py-1 bg-gray-800 text-white rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
            </div>
          ) : (
            <div
              className={`text-sm wrap-anywhere ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </div>
          )}
        </div>
      </div>

      {/* Right section: action buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          disabled={!canEdit}
          onClick={() => {
            if (canEdit) setEditing((s) => !s);
            if (!canEdit) setEditing(false);
          }}
          className={`text-sm px-3 py-1 rounded ${
            canEdit
              ? "bg-gray-100 hover:bg-gray-200"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
          aria-pressed={editing}
        >
          {editing ? "Cancel" : "Edit"}
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-sm px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
