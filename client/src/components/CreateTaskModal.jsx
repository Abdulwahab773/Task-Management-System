import { useState } from "react";
import {X, Upload, ChevronDown, Search} from "lucide-react"
 
const CreateTaskModal = ({ isOpen, onClose, onCreateTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    assignedTo: [],
    stage: 'todo',
    date: '',
    priority: 'medium',
    assets: []
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    { id: 1, name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
    { id: 2, name: 'Sarah Smith', avatar: 'SS', color: 'bg-purple-500' },
    { id: 3, name: 'Mike Johnson', avatar: 'MJ', color: 'bg-orange-500' },
    { id: 4, name: 'Emily Davis', avatar: 'ED', color: 'bg-pink-500' },
    { id: 5, name: 'Alex Wilson', avatar: 'AW', color: 'bg-green-500' },
    { id: 6, name: 'Lisa Brown', avatar: 'LB', color: 'bg-red-500' },
    { id: 7, name: 'Tom Garcia', avatar: 'TG', color: 'bg-indigo-500' },
    { id: 8, name: 'Nina Martinez', avatar: 'NM', color: 'bg-yellow-500' }
  ];

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newAssets = files.map(file => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
      name: file.name
    }));
    setFormData({ ...formData, assets: [...formData.assets, ...newAssets] });
  };

  const removeAsset = (id) => {
    setFormData({
      ...formData,
      assets: formData.assets.filter(asset => asset.id !== id)
    });
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.date) {
      alert('Please fill in required fields');
      return;
    }
    onCreateTask(formData);
    setFormData({
      title: '',
      assignedTo: [],
      stage: 'todo',
      date: '',
      priority: 'medium',
      assets: []
    });
    setSearchQuery('');
    onClose();
  };

  const toggleUser = (userId) => {
    setFormData({
      ...formData,
      assignedTo: formData.assignedTo.includes(userId)
        ? formData.assignedTo.filter(id => id !== userId)
        : [...formData.assignedTo, userId]
    });
  };

  const getSelectedUsers = () => {
    return users.filter(user => formData.assignedTo.includes(user.id));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-4 sm:px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Create New Task</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter task title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign Task To
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  {formData.assignedTo.length === 0 ? (
                    <span className="text-gray-500">Select users...</span>
                  ) : (
                    <>
                      <span className="text-sm text-gray-700">
                        {formData.assignedTo.length} user{formData.assignedTo.length > 1 ? 's' : ''} selected
                      </span>
                      <div className="flex -space-x-2">
                        {getSelectedUsers().slice(0, 3).map(user => (
                          <div
                            key={user.id}
                            className={`w-6 h-6 ${user.color} rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white`}
                          >
                            {user.avatar}
                          </div>
                        ))}
                        {formData.assignedTo.length > 3 && (
                          <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white">
                            +{formData.assignedTo.length - 3}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
                <ChevronDown size={20} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-hidden">
                  <div className="p-3 border-b sticky top-0 bg-white">
                    <div className="relative">
                      <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search users..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {filteredUsers.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        No users found
                      </div>
                    ) : (
                      filteredUsers.map(user => (
                        <label
                          key={user.id}
                          className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-3 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={formData.assignedTo.includes(user.id)}
                            onChange={() => toggleUser(user.id)}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                          />
                          <div className={`w-8 h-8 ${user.color} rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}>
                            {user.avatar}
                          </div>
                          <span className="text-gray-700 font-medium">{user.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Stage
            </label>
            <select
              value={formData.stage}
              onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer"
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority Level
            </label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer"
            >
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Assets
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-blue-400 transition-colors cursor-pointer bg-gray-50">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="mx-auto mb-3 text-gray-400" size={32} />
                <p className="text-sm font-medium text-gray-700 mb-1">Click to upload images</p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </label>
            </div>

            {formData.assets.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {formData.assets.map(asset => (
                  <div key={asset.id} className="relative group">
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-24 sm:h-28 object-cover rounded-lg border-2 border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removeAsset(asset.id)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                    >
                      <X size={14} />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs p-2 rounded-b-lg truncate">
                      {asset.name}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <button
              onClick={handleSubmit}
              className="w-full sm:flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Create Task
            </button>
            <button
              onClick={onClose}
              className="w-full sm:flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTaskModal;