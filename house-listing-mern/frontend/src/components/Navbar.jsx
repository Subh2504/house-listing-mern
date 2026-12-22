import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  House,
  Building2,
  UserRound,
  LogOut,
  PlusCircle,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, isAuthenticated, signOut } = useAuth();

  const navigate = useNavigate();
  const profileRef = useRef(null);
  const profileButtonRef = useRef(null);

  const userName = user?.name || "My Account";

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape" && profileOpen) {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileOpen]);

  // Logout
  const logout = () => {
    signOut();
    closeMenus();
    navigate("/login", { replace: true });
  };

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-teal-700"
        : "text-slate-600 hover:text-teal-700"
    }`;

  const buttonStyle =
    "flex items-center justify-center gap-2 rounded-xl bg-[#0B3536] px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800";

  const dropdownItem =
    "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3536] text-[#D4AF77] shadow-sm">
              <House size={27} strokeWidth={1.8} />
            </div>

            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B3536]">
              House
              <span className="text-teal-600">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">

            <NavLink
              to="/"
              end
              className={linkStyle}
              onClick={closeMenus}
            >
              <House size={18} />
              Home
            </NavLink>

            <NavLink
              to="/listings"
              className={linkStyle}
              onClick={closeMenus}
            >
              <Building2 size={18} />
              Buy Properties
            </NavLink>

            {isAuthenticated ? (
              <>
                <Link
                  to="/add-property"
                  className={buttonStyle}
                  onClick={closeMenus}
                >
                  <PlusCircle size={18} />
                  Post Property
                </Link>

                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>

                  <button
                    ref={profileButtonRef}
                    type="button"
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    aria-controls="profile-dropdown"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 hover:border-teal-300 transition"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B3536] text-[#D4AF77] text-sm font-semibold">
                      {initials}
                    </div>

                    <span className="max-w-32 truncate text-sm font-medium text-[#0B3536]">
                      {userName}
                    </span>

                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profileOpen && (
                    <div
                      id="profile-dropdown"
                      className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl"
                    >

                      {/* User Information */}
                      <div className="px-4 py-4 border-b border-slate-100 mb-2">

                        <p className="font-semibold text-[#0B3536] truncate">
                          {userName}
                        </p>

                        {user?.email && (
                          <p className="text-xs text-slate-500 mt-1 truncate">
                            {user.email}
                          </p>
                        )}

                      </div>

                      <Link
                        to="/dashboard"
                        onClick={closeMenus}
                        className={dropdownItem}
                      >
                        <LayoutDashboard size={19} />
                        My Dashboard
                      </Link>

                      <Link
                        to="/add-property"
                        onClick={closeMenus}
                        className={dropdownItem}
                      >
                        <PlusCircle size={19} />
                        Post Property
                      </Link>

                      <div className="border-t border-slate-100 mt-2 pt-2">
                        <button
                          type="button"
                          onClick={logout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50 transition"
                        >
                          <LogOut size={19} />
                          Sign out
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              </>
            ) : (
              <Link to="/login" className={buttonStyle}>
                <UserRound size={18} />
                Sign in
              </Link>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-slate-200 p-2 text-[#0B3536] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="flex flex-col gap-5 border-t border-slate-100 py-5 lg:hidden"
          >

            {isAuthenticated && (
              <div className="flex items-center gap-3 rounded-xl bg-teal-50 p-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B3536] text-[#D4AF77] font-semibold">
                  {initials}
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-[#0B3536] truncate">
                    {userName}
                  </p>

                  <p className="text-xs text-slate-500 truncate">
                    {user?.email}
                  </p>
                </div>

              </div>
            )}

            <NavLink
              to="/"
              end
              className={linkStyle}
              onClick={closeMenus}
            >
              <House size={19} />
              Home
            </NavLink>

            <NavLink
              to="/listings"
              className={linkStyle}
              onClick={closeMenus}
            >
              <Building2 size={19} />
              Buy Properties
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink
                  to="/dashboard"
                  className={linkStyle}
                  onClick={closeMenus}
                >
                  <LayoutDashboard size={19} />
                  My Dashboard
                </NavLink>

                <Link
                  to="/add-property"
                  className={buttonStyle}
                  onClick={closeMenus}
                >
                  <PlusCircle size={19} />
                  Post Property
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-2 text-sm font-medium text-red-600"
                >
                  <LogOut size={19} />
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className={buttonStyle}
                onClick={closeMenus}
              >
                <UserRound size={19} />
                Sign in
              </Link>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}