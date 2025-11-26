import React, { useState } from 'react';
import { Plus, CheckSquare } from 'lucide-react';
import CreateTaskModal from "../../components/CreateTaskModal.jsx"
import TaskCard from '../../components/TaskCard.jsx';


const TaskBoard = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Review Code Changes',
      date: '9-Feb-2024',
      project: 'Blog App Admin Dashboard',
      stage: 'todo',
      priority: 'medium',
      subtasks: { completed: 0, total: 0 },
      comments: 5,
      attachments: 1,
      assignees: [
        { avatar: 'JD', name: 'John Doe', color: 'bg-orange-500' },
        { avatar: 'SS', name: 'Sarah Smith', color: 'bg-blue-500' }
      ],
      tag: 'Website App'
    },
    {
      id: 2,
      title: 'Website Project Proposal Review',
      date: '7-Feb-2024',
      project: 'Blog App Dashboard',
      stage: 'inprogress',
      priority: 'high',
      subtasks: { completed: 4, total: 4 },
      comments: 3,
      attachments: 2,
      assignees: [
        { avatar: 'MJ', name: 'Mike Johnson', color: 'bg-red-500' },
        { avatar: 'ED', name: 'Emily Davis', color: 'bg-blue-500' },
        { avatar: 'JD', name: 'John Doe', color: 'bg-purple-500' }
      ],
      tag: 'Design'
    },
    {
      id: 3,
      title: 'Task Manager Youtube Video',
      date: '11-Feb-2024',
      project: 'Blog App Admin Dashboard',
      stage: 'completed',
      priority: 'medium',
      subtasks: { completed: 1, total: 2 },
      comments: 2,
      attachments: 1,
      assignees: [
        { avatar: 'SS', name: 'Sarah Smith', color: 'bg-orange-500' },
        { avatar: 'MJ', name: 'Mike Johnson', color: 'bg-blue-500' }
      ],
      tag: 'Website App'
    },
    {
      id: 4,
      title: 'Bug Fixing',
      date: '7-Feb-2024',
      project: 'Check Login code and fix bugs asap',
      stage: 'todo',
      priority: 'high',
      subtasks: { completed: 1, total: 6 },
      comments: 5,
      attachments: 1,
      assignees: [
        { avatar: 'JD', name: 'John Doe', color: 'bg-orange-500' },
        { avatar: 'ED', name: 'Emily Davis', color: 'bg-red-500' },
        { avatar: 'SS', name: 'Sarah Smith', color: 'bg-blue-500' }
      ],
      tag: 'Bug Fixing'
    },
    {
      id: 5,
      title: 'Duplicate - Website Project Proposal',
      date: '7-Feb-2024',
      project: 'Blog App Dashboard',
      stage: 'inprogress',
      priority: 'high',
      subtasks: { completed: 0, total: 8 },
      comments: 8,
      attachments: 2,
      assignees: [
        { avatar: 'MJ', name: 'Mike Johnson', color: 'bg-red-500' },
        { avatar: 'JD', name: 'John Doe', color: 'bg-blue-500' },
        { avatar: 'ED', name: 'Emily Davis', color: 'bg-purple-500' }
      ],
      tag: 'Design'
    },
    {
      id: 6,
      title: 'Duplicate - Review Code Changes',
      date: '7-Feb-2024',
      project: 'Blog App Admin Dashboard',
      stage: 'completed',
      priority: 'medium',
      subtasks: { completed: 0, total: 0 },
      comments: 0,
      attachments: 1,
      assignees: [
        { avatar: 'SS', name: 'Sarah Smith', color: 'bg-orange-500' },
        { avatar: 'MJ', name: 'Mike Johnson', color: 'bg-blue-500' }
      ],
      tag: 'Website App'
    }
  ]);

  const handleCreateTask = (taskData) => {
    const users = [
      { id: 1, name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: 2, name: 'Sarah Smith', avatar: 'SS', color: 'bg-purple-500' },
      { id: 3, name: 'Mike Johnson', avatar: 'MJ', color: 'bg-orange-500' },
      { id: 4, name: 'Emily Davis', avatar: 'ED', color: 'bg-pink-500' }
    ];

    const newTask = {
      id: Date.now(),
      title: taskData.title,
      date: new Date(taskData.date).toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      }),
      project: 'New Project',
      stage: taskData.stage,
      priority: taskData.priority,
      subtasks: { completed: 0, total: 0 },
      comments: 0,
      attachments: taskData.assets.length,
      assignees: taskData.assignedTo.map(userId => {
        const user = users.find(u => u.id === userId);
        return {
          avatar: user.avatar,
          name: user.name,
          color: user.color
        };
      }),
      tag: taskData.stage === 'todo' ? 'New Task' : taskData.stage === 'inprogress' ? 'In Progress' : 'Done'
    };
    setTasks([newTask, ...tasks]);
  };

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'all') return true;
    return task.stage === activeFilter;
  });


  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-[1600px] mx-auto p-3 sm:p-4 lg:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tasks</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 cursor-pointer text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:scale-105 text-sm sm:text-base"
          >
            <Plus size={18} className="sm:w-5 sm:h-5" />
            Create Task
          </button>
        </div>

        <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 sm:px-5 py-2 sm:py-2.5 cursor-pointer rounded-lg font-semibold whitespace-nowrap transition-all shadow-sm text-sm sm:text-base ${
              activeFilter === 'all'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            All Tasks
          </button>
          <button
            onClick={() => setActiveFilter('todo')}
            className={`px-3 sm:px-5 py-2 sm:py-2.5 cursor-pointer rounded-lg font-semibold whitespace-nowrap flex items-center gap-2 transition-all shadow-sm text-sm sm:text-base ${
              activeFilter === 'todo'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            <div className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${activeFilter === 'todo' ? 'bg-white' : 'bg-blue-500'}`}></div>
            To Do
          </button>
          <button
            onClick={() => setActiveFilter('inprogress')}
            className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg cursor-pointer font-semibold whitespace-nowrap flex items-center gap-2 transition-all shadow-sm text-sm sm:text-base ${
              activeFilter === 'inprogress'
                ? 'bg-orange-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            <div className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${activeFilter === 'inprogress' ? 'bg-white' : 'bg-orange-500'}`}></div>
            In Progress
          </button>
          <button
            onClick={() => setActiveFilter('completed')}
            className={`px-3 sm:px-5 py-2 sm:py-2.5 cursor-pointer rounded-lg font-semibold whitespace-nowrap flex items-center gap-2 transition-all shadow-sm text-sm sm:text-base ${
              activeFilter === 'completed'
                ? 'bg-green-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            <div className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${activeFilter === 'completed' ? 'bg-white' : 'bg-green-500'}`}></div>
            Completed
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <div className="text-gray-400 mb-3 sm:mb-4">
              <CheckSquare size={48} className="sm:w-16 sm:h-16 mx-auto" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No tasks found</h3>
            <p className="text-sm sm:text-base text-gray-500">Create a new task to get started!</p>
          </div>
        )}
      </div>

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateTask={handleCreateTask}
      />
    </div>
  );
};

export default TaskBoard;