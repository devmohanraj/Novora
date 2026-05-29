import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PenSquare, User, LogOut, Menu, X } from "lucide-react";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand-600 flex items-center gap-1.5 py-1.5 px-3 rounded-lg ${
      isActive
        ? "text-brand-600 bg-brand-50"
        : "text-zinc-600 hover:bg-zinc-100"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `text-base font-semibold transition-colors flex items-center gap-2 p-3 rounded-xl ${
      isActive
        ? "text-brand-600 bg-brand-50"
        : "text-zinc-700 hover:bg-zinc-100"
    }`;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-zinc-200/50 glass-nav transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-900 group"
            >
              <span className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-display font-bold shadow-md shadow-brand-200 group-hover:scale-105 transition-transform duration-300">
                N
              </span>
              <span className="font-display group-hover:text-brand-600 transition-colors">
                Novora
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-3">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink to="/create" className={navLinkClass}>
                  <PenSquare className="w-4 h-4" />
                  Write
                </NavLink>
                <NavLink to="/profile" className={navLinkClass}>
                  <User className="w-4 h-4" />
                  Dashboard
                </NavLink>

                <div className="h-4 w-px bg-zinc-200 mx-1"></div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navLinkClass}>
                  Sign In
                </NavLink>
                <Link
                  to="/register"
                  className="text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-100 hover:shadow-brand-200 py-2 px-4 rounded-xl transition-all duration-300"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Drawer Trigger Toggle */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay/Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-200 bg-white/95 backdrop-blur-md absolute top-16 left-0 w-full z-50 page-fade-in shadow-xl">
          <div className="px-4 pt-3 pb-6 space-y-2">
            <NavLink
              to="/"
              end
              onClick={() => setIsOpen(false)}
              className={mobileNavLinkClass}
            >
              Home
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink
                  to="/create"
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClass}
                >
                  <PenSquare className="w-5 h-5 text-brand-500" />
                  Write Article
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClass}
                >
                  <User className="w-5 h-5 text-brand-500" />
                  Dashboard Profile
                </NavLink>

                <div className="border-t border-zinc-100 my-3 pt-3">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 p-3 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors font-medium text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="border-t border-zinc-100 my-3 pt-3 space-y-2">
                  <NavLink
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className={mobileNavLinkClass}
                  >
                    Sign In
                  </NavLink>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center block font-semibold text-white bg-brand-600 hover:bg-brand-700 py-3 px-4 rounded-xl transition-colors shadow-md shadow-brand-100"
                  >
                    Get Started
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
