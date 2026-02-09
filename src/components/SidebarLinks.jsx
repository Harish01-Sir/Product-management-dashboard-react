import { NavLink } from "react-router-dom";

const SidebarLinks = ({ to, icon, label, collapsed, closeMobile }) => {
  return (
      <NavLink
        to={to}
        onClick={closeMobile}
        className={({ isActive }) =>
          `flex items-center gap-3 mb-3 px-3 py-2 rounded-md ${
            isActive
              ? "bg-gray-100 text-gray-800 font-medium text-shadow-sm"
              : "hover:bg-gray-800 hover:text-gray-50"
          }`
        }
      >
        {icon}
        {!collapsed && <span className={`w-50`}>{label}</span>}
      </NavLink>
  );
};

export default SidebarLinks;
