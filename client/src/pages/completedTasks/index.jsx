import { Plus } from "lucide-react";
import React, { useState } from "react";
import TaskCard from "../../components/TaskCard";

const CompletedTasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Review Code Changes",
      date: "9-Feb-2024",
      project: "Blog App Admin Dashboard",
      stage: "todo",
      priority: "medium",
      subtasks: { completed: 0, total: 0 },
      comments: 5,
      attachments: 1,
      assignees: [
        { avatar: "JD", name: "John Doe", color: "bg-orange-500" },
        { avatar: "SS", name: "Sarah Smith", color: "bg-blue-500" },
      ],
      tag: "Website App",
    },
    {
      id: 2,
      title: "Website Project Proposal Review",
      date: "7-Feb-2024",
      project: "Blog App Dashboard",
      stage: "inprogress",
      priority: "high",
      subtasks: { completed: 4, total: 4 },
      comments: 3,
      attachments: 2,
      assignees: [
        { avatar: "MJ", name: "Mike Johnson", color: "bg-red-500" },
        { avatar: "ED", name: "Emily Davis", color: "bg-blue-500" },
        { avatar: "JD", name: "John Doe", color: "bg-purple-500" },
      ],
      tag: "Design",
    },
    {
      id: 3,
      title: "Task Manager Youtube Video",
      date: "11-Feb-2024",
      project: "Blog App Admin Dashboard",
      stage: "completed",
      priority: "medium",
      subtasks: { completed: 1, total: 2 },
      comments: 2,
      attachments: 1,
      assignees: [
        { avatar: "SS", name: "Sarah Smith", color: "bg-orange-500" },
        { avatar: "MJ", name: "Mike Johnson", color: "bg-blue-500" },
      ],
      tag: "Website App",
    },
    {
      id: 4,
      title: "Bug Fixing",
      date: "7-Feb-2024",
      project: "Check Login code and fix bugs asap",
      stage: "todo",
      priority: "high",
      subtasks: { completed: 1, total: 6 },
      comments: 5,
      attachments: 1,
      assignees: [
        { avatar: "JD", name: "John Doe", color: "bg-orange-500" },
        { avatar: "ED", name: "Emily Davis", color: "bg-red-500" },
        { avatar: "SS", name: "Sarah Smith", color: "bg-blue-500" },
      ],
      tag: "Bug Fixing",
    },
    {
      id: 5,
      title: "Duplicate - Website Project Proposal",
      date: "7-Feb-2024",
      project: "Blog App Dashboard",
      stage: "inprogress",
      priority: "high",
      subtasks: { completed: 0, total: 8 },
      comments: 8,
      attachments: 2,
      assignees: [
        { avatar: "MJ", name: "Mike Johnson", color: "bg-red-500" },
        { avatar: "JD", name: "John Doe", color: "bg-blue-500" },
        { avatar: "ED", name: "Emily Davis", color: "bg-purple-500" },
      ],
      tag: "Design",
    },
    {
      id: 6,
      title: "Duplicate - Review Code Changes",
      date: "7-Feb-2024",
      project: "Blog App Admin Dashboard",
      stage: "completed",
      priority: "medium",
      subtasks: { completed: 0, total: 0 },
      comments: 0,
      attachments: 1,
      assignees: [
        { avatar: "SS", name: "Sarah Smith", color: "bg-orange-500" },
        { avatar: "MJ", name: "Mike Johnson", color: "bg-blue-500" },
      ],
      tag: "Website App",
    },
    
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-[1600px] mx-auto p-3 sm:p-4 lg:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Completed Tasks
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompletedTasks;
