import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx"
import Navbar from "../components/Navbar.jsx";

export default function DashboardLayout() {
  return (
    <div className="flex">
      <Navbar/>
      <Sidebar />

      <div className="flex-1 mt-15 ">
        <Outlet />
      </div>
    </div>
  );
}
