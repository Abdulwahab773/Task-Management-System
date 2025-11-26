import { 
  Plus, 
  MoreHorizontal, 
  CheckSquare, 
  MessageSquare, 
  Paperclip,
  FolderOpen,
  Edit3,
  PlusSquare,
  Trash2
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const TaskCard = ({ task }) => {
  const [configModal, setConfigModal] = useState(false);
  const modalRef = useRef(null);

  
  useEffect(() => {
    function handleClickOutside(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setConfigModal(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);



  const priorityConfig = {
    high: { color: 'text-red-600', bg: 'bg-red-50', label: 'HIGH PRIORITY' },
    medium: { color: 'text-orange-600', bg: 'bg-orange-50', label: 'MEDIUM PRIORITY' },
    low: { color: 'text-green-600', bg: 'bg-green-50', label: 'LOW PRIORITY' }
  };

  const config = priorityConfig[task.priority];

  return (
    <div className="relative bg-white rounded-lg border border-gray-200 p-3 sm:p-4 hover:shadow-lg transition-all duration-200 cursor-pointer">

      {/* TOP BAR */}
      <div className="flex items-start justify-between mb-3">
        <span className={`text-xs font-semibold ${config.color} uppercase tracking-wide`}>
          {config.label}
        </span>

        <button 
          onClick={() => setConfigModal(!configModal)} 
          className="text-gray-400 hover:text-gray-600 transition-colors p-1 cursor-pointer"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* MAIN CONTENT */}
      <h3 className="font-semibold text-gray-800 mb-1.5 leading-tight text-sm sm:text-base">{task.title}</h3>
      <p className="text-xs sm:text-sm text-gray-500 mb-3">{task.date}</p>

      {/* DROPDOWN MENU */}
      {configModal && (
        <div 
          ref={modalRef}
          className="absolute right-3 top-10 bg-white shadow-xl border border-gray-200 rounded-lg w-40 py-2 z-50 animate-fadeIn"
        >
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 text-sm text-gray-700 cursor-pointer">
            <FolderOpen size={16} />
            Open Task
          </button>

          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 text-sm text-gray-700 cursor-pointer">
            <Edit3 size={16} />
            Edit
          </button>

          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 text-sm text-gray-700 cursor-pointer">
            <PlusSquare size={16} />
            Add Subtask
          </button>

          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-red-50 text-sm text-red-600 cursor-pointer">
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-2 sm:p-3 mb-3">
        <p className="text-xs text-gray-600 font-medium mb-1">Project:</p>
        <p className="text-xs sm:text-sm text-gray-800 font-medium">{task.project}</p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3 pb-3 border-b">
        <span className="flex items-center gap-1 sm:gap-1.5">
          <CheckSquare size={14} />
          <span className="font-medium">{task.subtasks?.completed || 0}/{task.subtasks?.total || 0}</span>
        </span>
        <span className="flex items-center gap-1 sm:gap-1.5">
          <MessageSquare size={14} />
          <span className="font-medium">{task.comments || 0}</span>
        </span>
        <span className="flex items-center gap-1 sm:gap-1.5">
          <Paperclip size={14} />
          <span className="font-medium">{task.attachments || 0}</span>
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignees?.map((assignee, idx) => (
            <div
              key={idx}
              className={`w-6 h-6 sm:w-8 sm:h-8 ${assignee.color} rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white shadow-sm hover:scale-110 transition-transform cursor-pointer`}
              title={assignee.name}
            >
              {assignee.avatar}
            </div>
          ))}
        </div>
        <span className={`text-xs px-2 sm:px-3 py-1 sm:py-1.5 ${config.bg} ${config.color} rounded-full font-semibold`}>
          {task.tag}
        </span>
      </div>

      <button className="mt-3 sm:mt-4 w-full text-xs sm:text-sm text-gray-600 hover:text-gray-800 flex items-center justify-center gap-1.5 py-2 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all cursor-pointer">
        <Plus size={14} />
        <span className="font-medium">ADD SUBTASK</span>
      </button>

    </div>
  );
};

export default TaskCard;
