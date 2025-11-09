import { NavLink } from "react-router-dom";
import { FaChartLine } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { FiHome } from "react-icons/fi";
import { FaBox } from "react-icons/fa";

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const navItems = [
    { name: "Home", href: "/", icon: <FiHome className="w-5 h-5" /> },
    { name: "Products", href: "/products", icon: <FaBox className="w-5 h-5" /> },
    { name: "Analytics", href: "/analytics", icon: <FaChartLine className="w-5 h-5" /> },
    { name: "Settings", href: "/settings", icon: <IoSettingsSharp className="w-5 h-5" /> },
  ];

  return (
    <aside
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-card border-r border-border h-screen fixed left-0 top-0 transition-all duration-300 flex flex-col z-20`}
    >
      {/* Logo and Toggle */}
      <div className="p-6 flex items-center justify-between border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FaBox className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">ProductHub</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed((v) => !v)}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <svg
            className={`w-5 h-5 transition-transform ${isCollapsed ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      </div>
      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                   ${isActive
                      ? "bg-primary text-primary-foreground border-l-4 border-blue-500 shadow-lg"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"}
                   ${isCollapsed ? "justify-center" : ""}`
                }
                end
              >
                {item.icon}
                {!isCollapsed && <span className="font-medium">{item.name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* User Section */}
      <div className="p-4 border-t border-border">
        <div
          className={`flex items-center gap-3 px-4 py-3 hover:bg-secondary rounded-lg transition-colors cursor-pointer
            ${isCollapsed ? "justify-center" : ""}`}
        >
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
            <span className="text-sm font-medium">JD</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
