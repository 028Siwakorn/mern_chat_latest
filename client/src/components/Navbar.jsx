import React from "react";
import {
  MessageSquare,
  Settings,
  User,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Link, useLocation } from "react-router";

const Navbar = () => {
  const { authUser, logOut } = useAuthStore();
  const location = useLocation();

  const getButtonClass = (path) => {
    const isActive = location.pathname === path;
    const baseClass =
      "flex items-center gap-2 text-sm transition-all px-3 py-2 rounded-lg border ";

    if (isActive) {
      return baseClass + "text-primary bg-base-content/10 border-base-content/20 shadow-sm";
    }
    return (
      baseClass +
      "text-base-content/80 hover:text-base-content bg-transparent hover:bg-base-content/5 border-transparent"
    );
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-base-200 border-b border-base-300 shrink-0 sticky top-0 z-50">
      {/* --- โลโก้ซ้ายบน --- */}
      <Link
        to="/"
        className="flex items-center gap-2 font-medium text-base-content cursor-pointer hover:opacity-80 transition-opacity"
      >
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <MessageSquare className="w-4 h-4 text-primary" />
        </div>
        <span className="tracking-tight">SE Chat</span>
      </Link>

      {/* --- เมนูด้านขวา --- */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* ปุ่ม Settings */}
        <Link to="/settings" className={getButtonClass("/settings")}>
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Settings</span>
        </Link>

        {authUser ? (
          <>
            {/* ปุ่ม Profile */}
            <Link to="/profile" className={getButtonClass("/profile")}>
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </Link>

            {/* ปุ่ม Logout */}
            <button
              onClick={logOut}
              className="flex items-center gap-2 text-sm text-base-content/60 hover:text-error transition-colors px-3 py-2"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        ) : (
          <>
            {/* ปุ่ม Login */}
            <Link to="/login" className={getButtonClass("/login")}>
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Login</span>
            </Link>

            {/* ปุ่ม Register */}
            <Link
              to="/register"
              className="flex items-center gap-2 text-sm bg-primary hover:opacity-90 text-primary-content px-3 py-2 rounded-lg transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Register</span>
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
