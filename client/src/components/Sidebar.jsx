import React, { useState, useEffect } from "react";
import {
  DashboardIcon,
  TasksIcon,
  CompletedIcon,
  InProgressIcon,
  ToDoIcon,
  TeamIcon,
  TrashIcon,
  MenuIcon,
  CloseIcon,
  LogoIcon,
} from "../utils/icons.jsx";
import { Link, useLocation } from "react-router-dom";

export default function TaskMeApp({ children }) {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <DashboardIcon />, link: "/dashboard" },
    { id: "tasks", label: "Tasks", icon: <TasksIcon />, link: "/dashboard/tasks" },
    { id: "completed", label: "Completed", icon: <CompletedIcon />, link: "/dashboard/completed" },
    { id: "inprogress", label: "In Progress", icon: <InProgressIcon />, link: "/dashboard/inprogress" },
    { id: "todo", label: "To Do", icon: <ToDoIcon />, link: "/dashboard/todo" },
    { id: "team", label: "Team", icon: <TeamIcon />, link: "/dashboard/team" },
    { id: "trash", label: "Trash", icon: <TrashIcon />, link: "/dashboard/trash" },
  ];

  useEffect(() => {
    const current = location.pathname.split("/")[2] || "dashboard";
    setActiveTab(current);
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-gray-50">


      <header className="md:hidden bg-white border-b border-gray-200 p-4 fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center justify-between">

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-gray-600 hover:text-gray-800 cursor-pointer"
          >
            <MenuIcon />
          </button>

          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-xl font-bold text-gray-800">TaskMe</span>
          </div>

          <div className="w-6" />
        </div>
      </header>


      <aside className="hidden md:flex md:flex-col md:w-64 bg-white border-r border-gray-200 fixed h-full">
        <div className="p-3.5 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-xl font-semibold text-gray-800">TaskMe</span>
          </div>
        </div>


        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <Link key={item.id} to={item.link}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full cursor-pointer flex items-center gap-3 px-4 py-3 rounded-4xl transition-all ${
                  activeTab === item.id
                    ? "bg-blue-800 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </Link>
          ))}
        </nav>
      </aside>


      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-[999] w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-xl font-bold text-gray-800">TaskMe</span>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-red-600 hover:text-red-400 cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <Link key={item.id} to={item.link}>
              <button
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full cursor-pointer flex items-center gap-3 px-4 py-3 rounded-4xl transition-all ${
                  activeTab === item.id
                    ? "bg-blue-800 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </Link>
          ))}
        </nav>
      </aside>

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-[998]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <main className="flex-1 md:ml-64 mt-16 md:mt-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
