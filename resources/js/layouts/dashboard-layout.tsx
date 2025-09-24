import React from "react";
import { Link, usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";

export default function AdminLayout({ children, title }) {
  const { auth } = usePage().props,
     handleLogout = (e) => {
    e.preventDefault();
    router.post("/logout");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="px-6 py-4 font-bold text-xl border-b">
          CoinSec
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/super-admin/" className="block p-2 rounded hover:bg-gray-200">Dashboard</Link>
          <Link href="/super-admin/attendance" className="block p-2 rounded hover:bg-gray-200">Attendance</Link>
          <Link href="/admin/staff" className="block p-2 rounded hover:bg-gray-200">Staff</Link>
          <Link href="/super-admin/shifts" className="block p-2 rounded hover:bg-gray-200">Shifts</Link>
          <Link href="/admin/users" className="block p-2 rounded hover:bg-gray-200">Users</Link>
          <Link href="/admin/logs" className="block p-2 rounded hover:bg-gray-200">System Logs</Link>
          <Link href="/admin/reports" className="block p-2 rounded hover:bg-gray-200">Reports</Link>
        </nav>
        <div className="p-4 border-t">
          <div className="text-sm">Logged in as</div>
          <div className="font-semibold">{auth.user.name}</div>
         
            <button
            onClick={handleLogout}
            className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg shadow transition"
          >
            Logout
          </button>
          
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b px-6 flex items-center justify-between">
          <h1 className="text-lg font-bold">{title}</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded hover:bg-gray-200">🔔</button>
            <button className="p-2 rounded hover:bg-gray-200">⚙️</button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
