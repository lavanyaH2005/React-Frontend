import React from "react";
import Sidebar from "./SideBar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60">{children}</main>
    </div>
  );
};

export default DashboardLayout;
