import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

export default function AppLayout({ isCollapsed, setIsCollapsed }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Collapsible Sidebar */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      {/* Content expands/collapses! */}
      <main
        className={`flex-1 p-8 transition-all duration-300 ${isCollapsed ? "ml-20" : "ml-64"}`}
      >
        <Outlet />
      </main>
      {/* Global Toast Notifications */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
