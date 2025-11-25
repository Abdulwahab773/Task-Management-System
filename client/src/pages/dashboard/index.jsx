import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, Clock, ListTodo, Settings, ArrowUp, ArrowDown } from 'lucide-react';

const Dashboard = () => {
  const [tasks] = useState([
    { id: 1, title: 'Duplicate - Review Code Changes', priority: 'Medium', team: ['JW', 'AL'], createdAt: '2 hours ago', status: 'dot-orange' },
    { id: 2, title: 'Website Project Proposal Review', priority: 'High', team: ['JW', 'AL', 'JS'], createdAt: '2 days ago', status: 'dot-teal' },
    { id: 3, title: 'Task Manager Youtube Video', priority: 'Medium', team: ['JW', 'AL'], createdAt: 'in 2 days', status: 'dot-blue' },
    { id: 4, title: 'Bug Fixing', priority: 'High', team: ['JS', 'CA', 'AL'], createdAt: '2 days ago', status: 'dot-orange' },
    { id: 5, title: 'Duplicate - Website Project Proposal', priority: 'High', team: ['CA', 'AL', 'JS'], createdAt: '2 days ago', status: 'dot-orange' },
    { id: 6, title: 'Duplicate - Review Code Changes', priority: 'Medium', team: ['JW', 'AL'], createdAt: '2 days ago', status: 'dot-orange' },
    { id: 7, title: 'Duplicate - Website Project Proposal', priority: 'Normal', team: ['CA', 'AL', 'JS'], createdAt: '2 days ago', status: 'dot-orange' },
    { id: 8, title: 'Review Code Changes', priority: 'Medium', team: ['JW', 'AL'], createdAt: '4 days ago', status: 'dot-orange' },
    { id: 9, title: 'Website Project Proposal', priority: 'High', team: ['CA', 'AL', 'JS'], createdAt: '2 days ago', status: 'dot-teal' }
  ]);

  const [users] = useState([
    { name: 'John Wilson', role: 'Analyst', status: 'Active', createdAt: '2 days ago', color: 'bg-purple-600' },
    { name: 'Alex Johnson', role: 'Designer', status: 'Active', createdAt: '2 days ago', color: 'bg-green-600' },
    { name: 'Jane Smith', role: 'Manager', status: 'Active', createdAt: '2 days ago', color: 'bg-purple-700' },
    { name: 'Codewavve Asante', role: 'Admin', status: 'Active', createdAt: '3 days ago', color: 'bg-pink-600' }
  ]);

  const chartData = [
    { name: 'High', total: 2400 },
    { name: 'Medium', total: 2100 },
    { name: 'Low', total: 2300 }
  ];

  const stats = [
    {
      title: 'TOTAL TASK',
      value: '9',
      subtitle: '111 last month',
      icon: ListTodo,
      bgColor: 'bg-blue-500',
      iconBg: 'bg-blue-600'
    },
    {
      title: 'COMPLETED TASK',
      value: '1',
      subtitle: '111 last month',
      icon: CheckCircle,
      bgColor: 'bg-teal-600',
      iconBg: 'bg-teal-700'
    },
    {
      title: 'TASK IN PROGRESS',
      value: '3',
      subtitle: '111 last month',
      icon: Clock,
      bgColor: 'bg-amber-500',
      iconBg: 'bg-amber-600'
    },
    {
      title: 'TODOS',
      value: '5',
      subtitle: '111 last month',
      icon: Settings,
      bgColor: 'bg-pink-600',
      iconBg: 'bg-pink-700'
    }
  ];

  const getPriorityIcon = (priority) => {
    if (priority === 'High') return <ArrowUp className="w-3 h-3 text-red-500" />;
    if (priority === 'Medium') return <ArrowUp className="w-3 h-3 text-gray-400" />;
    return null;
  };

  const getStatusDot = (status) => {
    const colors = {
      'dot-orange': 'bg-orange-500',
      'dot-teal': 'bg-teal-500',
      'dot-blue': 'bg-blue-500'
    };
    return <span className={`inline-block w-2 h-2 rounded-full ${colors[status] || 'bg-gray-400'}`}></span>;
  };

  const getTeamAvatars = (team) => {
    const avatarColors = {
      'JW': 'bg-blue-500',
      'AL': 'bg-yellow-500',
      'JS': 'bg-red-500',
      'CA': 'bg-teal-500'
    };
    
    return (
      <div className="flex -space-x-2">
        {team.map((member, idx) => (
          <div key={idx} className={`w-7 h-7 rounded-full ${avatarColors[member] || 'bg-gray-500'} flex items-center justify-center text-white text-xs font-medium border-2 border-white`}>
            {member}
          </div>
        ))}
      </div>
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-700">{payload[0].payload.name}</p>
          <p className="text-sm text-gray-600">total : {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6 flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-xs md:text-sm font-medium mb-2">{stat.title}</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-1">{stat.value}</h2>
                <p className="text-gray-400 text-xs">{stat.subtitle}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-full`}>
                <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-6">Chart by Priority</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart 
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#6b7280', fontSize: 14 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 14 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(147, 147, 255, 0.1)' }} />
              <Bar 
                dataKey="total" 
                fill="#9393ff" 
                radius={[0, 0, 0, 0]}
                maxBarSize={120}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill="#9393ff" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
          {/* Tasks Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Task Title</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Priority</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Team</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Created At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getStatusDot(task.status)}
                          <span className="text-sm text-gray-700">{task.title}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {getPriorityIcon(task.priority)}
                          <span className="text-sm text-gray-600">{task.priority}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {getTeamAvatars(task.team)}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{task.createdAt}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Full Name</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Created At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full ${user.color} flex items-center justify-center text-white text-sm font-semibold`}>
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-800">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{user.createdAt}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;