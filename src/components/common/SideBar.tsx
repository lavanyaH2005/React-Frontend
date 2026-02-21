import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  CalendarPlus,
  Users,
  Settings,
  LogOut,
  Shield,
  Server,
  User,
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", path: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Bookings", path: "/admin/booking", icon: <CalendarPlus className="w-4 h-4" /> },
    { label: "Users", path: "/admin", icon: <Users className="w-4 h-4" /> },
    { label: "Settings", path: "/admin", icon: <Settings className="w-4 h-4" /> },
  ],
  system_admin: [
    { label: "Dashboard", path: "/system-admin", icon: <Server className="w-4 h-4" /> },
    { label: "Bookings", path: "/system-admin/booking", icon: <CalendarPlus className="w-4 h-4" /> },
    { label: "System Config", path: "/system-admin", icon: <Settings className="w-4 h-4" /> },
  ],
  user: [
    { label: "Dashboard", path: "/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Bookings", path: "/dashboard/booking", icon: <CalendarPlus className="w-4 h-4" /> },
  ],
};

const ROLE_ICONS: Record<UserRole, React.ReactNode> = {
  admin: <Shield className="w-3.5 h-3.5" />,
  system_admin: <Server className="w-3.5 h-3.5" />,
  user: <User className="w-3.5 h-3.5" />,
};

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  system_admin: "System Admin",
  user: "User",
};

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const items = NAV_ITEMS[user.role];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-60 h-screen bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">W</span>
          </div>
          <span className="text-sidebar-accent-foreground font-semibold text-sm">Workspace</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.path + item.label}
            to={item.path}
            end
            className={({ isActive }) =>
              `sidebar-item ${isActive ? "sidebar-item-active" : ""}`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-accent-foreground truncate">{user.name}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {ROLE_ICONS[user.role]}
              {ROLE_LABELS[user.role]}
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="sidebar-item w-full text-destructive hover:bg-destructive/10"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
