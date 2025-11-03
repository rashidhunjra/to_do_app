import React from "react";
import Navbar from "../components/navbar/Navbar";
import TaskInput from "../components/task/TaskInput";
import TaskList from "../components/task/TaskList";
import { useTodo } from "../features/todo";

export default function Home() {
  const { filteredTasks, filter, setFilter } = useTodo();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6">
          <h1 className="text-2xl font-semibold mb-4">Tasks</h1>
          <TaskInput />
          <TaskList tasks={filteredTasks} />
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setFilter("ALL")}
              className={`px-3 py-1 rounded ${
                filter === "ALL"
                  ? "bg-gray-800 text-white active:scale-95"
                  : "bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("ACTIVE")}
              className={`px-3 py-1 rounded ${
                filter === "ACTIVE"
                  ? "bg-gray-800 text-white active:scale-95"
                  : "bg-gray-200"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("COMPLETED")}
              className={`px-3 py-1 rounded ${
                filter === "COMPLETED"
                  ? "bg-gray-800 text-white active:scale-95"
                  : "bg-gray-200"
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => {}}
              className="ml-auto text-sm text-gray-500"
            >
              {/* placeholder for future actions */}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
