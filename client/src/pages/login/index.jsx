import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-6xl mt-10 mb-20 w-full lg:flex lg:items-center lg:justify-between gap-12">
        <div className="flex-1 text-center">
          
          <div className="flex justify-center">
            <p className="w-fit p-2 border border-gray-400 text-gray-500 rounded-4xl  text-sm mb-4">
              Manage all your task in one place!
            </p>
          </div>

          <h1 className="text-6xl font-bold text-blue-600 mb-2">Cloud-based</h1>
          <h1 className="text-6xl font-bold text-blue-600 mb-8">
            Task Manager
          </h1>

          {/* Animated Sphere */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400  to-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-800  to-blue-500 rounded-full opacity-80 animate-spin"></div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-blue-600 mb-1">
                Welcome back!
              </h2>
              <p className="text-sm text-gray-500">
                Keep all your credentials safe!
              </p>
            </div>

            <div className="space-y-4">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address:
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gmail.com"
                  className="w-full px-4 py-3 bg-gray-50 rounded-4xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password:
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="password"
                  className="w-full px-4 py-3 bg-gray-50 rounded-4xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                />
              </div>

              {/* Forgot Password Link */}
              <div className="text-left">
                <button className="text-sm cursor-pointer hover:underline text-gray-500 hover:text-blue-600">
                  Forgot Password?
                </button>
              </div>

              <div className="pt-2">
                <button className="w-full py-2 rounded-full bg-blue-600 text-white font-medium shadow cursor-pointer hover:bg-blue-700">
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
