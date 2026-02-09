import React, { useEffect, useState } from "react";
// import logo from "../assets/logo.jpg"
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import SidebarLinks from "./SidebarLinks";

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem("isCollapsed") === "true";
  });

  useEffect(() => {
    localStorage.setItem("isCollapsed", isCollapsed);
  }, [isCollapsed]);

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-white/20 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`h-full md:${isCollapsed ? "w-16" : "w-64"} fixed md:static top-0 left-0 md:translate-x-0 transition-all duration-300 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} z-50`}
      >
        <nav className="h-full bg-white border-r-gray-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between p-3 pb-3">
            {/* <img src={logo} alt="logo" className='w-25' /> */}
            {!isCollapsed && (
              <h1 className="text-gray-700 font-medium text-lg">
                Product Dashboard
              </h1>
            )}
            <button
              className="bg-gray-48 cursor-pointer hover:bg-gray-100 w-10 px-2 py-1 rounded-md hidden md:block"
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
            </button>
            <button
              className="bg-gray-48 cursor-pointer hover:bg-gray-100 w-10 px-2 py-1 rounded-md md:hidden"
              onClick={() => setIsMobileOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
          <hr className="mt-1" />
          <div className="py-4 px-3">
            <SidebarLinks
              to="/dashboard"
              icon={<LayoutDashboard />}
              label="Dashboard"
              collapsed={isCollapsed}
              closeMobile={() => setIsMobileOpen(false)}
            />
            <SidebarLinks
              to="/products"
              icon={<Layers />}
              label="Products"
              collapsed={isCollapsed}
              closeMobile={() => setIsMobileOpen(false)}
            />
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
