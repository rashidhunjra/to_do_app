//src/components/task/TaskList.jsx
import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  if (!tasks || tasks.length === 0) {
    return <div className="text-sm text-gray-500 mt-4">No tasks</div>;
  }

  return (
    <ul className="mt-4 space-y-2 ">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  );
}
