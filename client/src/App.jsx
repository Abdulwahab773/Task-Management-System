import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/login";
import Tasks from "./pages/tasks";
import DashboardLayout from "./layouts/DashboardLayout";
import CompletedTasks from "./pages/completedTasks";
import InProgressTasks from "./pages/inProgressTasks";
import Todo from "./pages/todo";
import Team from "./pages/team";
import Trash from "./pages/trash";
import Dashboard from "./pages/dashboard";

function App() {

  return (
    <>
      <Routes>
        
        <Route index element={<LoginPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="tasks" element={<Tasks />} />
          <Route path="completed" element={<CompletedTasks />} />
          <Route path="inprogress" element={<InProgressTasks />} />
          <Route path="todo" element={<Todo />} />
          <Route path="team" element={<Team />} />
          <Route path="trash" element={<Trash />} />
        
        </Route>


      </Routes>
    </>
  );
}

export default App;
