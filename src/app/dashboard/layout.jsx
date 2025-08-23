"use client";

import { useState } from "react";
import DashboardNavBar from "./components/DashboardNavBar";
import DashboardSidebar from "./components/DashboardSidebar";
import DashboardFooter from "./components/DashboardFooter";

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
  return (
    <div className="">
      <DashboardNavBar toggleSidebar={toggleSidebar}></DashboardNavBar>
      <div className="flex overflow-hidden">
        {/* Sidebar */}
        <div className="">
          <DashboardSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        </div>
        <div className="flex-1 p-6 overflow-auto ml-0 min-h-[calc(100vh-108px)] mt-10">{children}</div>
          </div>
          <DashboardFooter></DashboardFooter>
    </div>
  );
}
