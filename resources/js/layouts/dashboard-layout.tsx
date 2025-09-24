import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";
import {
  HiOutlineViewGrid,
  HiOutlineUserGroup,
  HiOutlineClipboardList,
  HiOutlineCalendar,
  HiOutlineUsers,
  HiOutlineDocumentReport,
  HiOutlineLogout,
  HiOutlineCog,
  HiOutlineBell,
} from "react-icons/hi";

const navLinks = [
  {
    href: "/super-admin/",
    label: "Dashboard",
    icon: <HiOutlineViewGrid size={22} />,
  },
  {
    href: "/super-admin/attendance",
    label: "Attendance",
    icon: <HiOutlineClipboardList size={22} />,
  },
  {
    href: "/super-admin/guards",
    label: "Guards",
    icon: <HiOutlineUserGroup size={22} />,
  },
  {
    href: "/super-admin/shifts",
    label: "Shifts",
    icon: <HiOutlineCalendar size={22} />,
  },
  {
    href: "/super-admin/users",
    label: "Users",
    icon: <HiOutlineUsers size={22} />,
  },
  {
    href: "/admin/logs",
    label: "System Logs",
    icon: <HiOutlineClipboardList size={22} />,
  },
  {
    href: "/admin/reports",
    label: "Reports",
    icon: <HiOutlineDocumentReport size={22} />,
  },
];

export default function AdminLayout({ children, title }) {
  const { auth } = usePage().props;
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    router.post("/logout");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-white shadow-md flex flex-col transition-all duration-200`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <span
            className={`font-bold text-xl transition-all duration-200 ${
              collapsed ? "hidden" : "block"
            }`}
          >
            CoinSec
          </span>
          <button
            className="ml-auto text-gray-500 hover:text-gray-700"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
          >
            {/* Hamburger icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 p-2 rounded hover:bg-gray-200 transition ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <span>{link.icon}</span>
              <span
                className={`${
                  collapsed ? "hidden" : "block"
                } transition-all duration-200`}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t flex flex-col items-center">
          {!collapsed && (
            <>
              <div className="text-sm">Logged in as</div>
              <div className="font-semibold">{auth.user.name}</div>
            </>
          )}
          <button
            onClick={handleLogout}
            className={`mt-3 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg shadow transition ${
              collapsed ? "px-2 py-2 w-10 h-10 justify-center" : ""
            }`}
            title="Logout"
          >
            <HiOutlineLogout size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b px-6 flex items-center justify-between">
          <h1 className="text-lg font-bold">{title}</h1>
          <div className="flex items-center space-x-4">
            <button
              className="p-2 rounded hover:bg-gray-200"
              title="Notifications"
            >
              <HiOutlineBell size={22} />
            </button>
            <button className="p-2 rounded hover:bg-gray-200" title="Settings">
              <HiOutlineCog size={22} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
