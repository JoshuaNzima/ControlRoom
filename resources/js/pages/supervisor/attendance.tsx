import React, { useState } from "react";
import DashboardLayout from "@/layouts/dashboardLayouts/supervisor-layout";

const supervisorMenu = [
  { name: "Dashboard", path: "/supervisor/dashboard" },
  { name: "Shifts", path: "/supervisor/shifts" },
  { name: "Guards", path: "/supervisor/guards" },
  { name: "Assignments", path: "/supervisor/assignments" },
  { name: "Attendance", path: "/supervisor/attendance" },
  { name: "Settings", path: "/supervisor/settings" },
];

// Mock attendance data
const mockAttendance = [
  {
    id: 1,
    guard: { name: "John Banda", badge_number: "G-001" },
    shift: "Day",
    date: "2025-09-25",
    check_in: "08:03",
    check_out: "16:45",
    status: "present",
  },
  {
    id: 2,
    guard: { name: "Mary Phiri", badge_number: "G-002" },
    shift: "Night",
    date: "2025-09-25",
    check_in: null,
    check_out: null,
    status: "absent",
  },
  {
    id: 3,
    guard: { name: "James Kamanga", badge_number: "G-003" },
    shift: "Day",
    date: "2025-09-25",
    check_in: "08:15",
    check_out: null,
    status: "late",
  },
  {
    id: 4,
    guard: { name: "Grace Mwale", badge_number: "G-004" },
    shift: "Day",
    date: "2025-09-25",
    check_in: null,
    check_out: null,
    status: "on_leave",
  },
];

function StatusBadge({ status }) {
  const color =
    status === "present"
      ? "bg-green-100 text-green-700"
      : status === "late"
      ? "bg-yellow-100 text-yellow-700"
      : status === "on_leave"
      ? "bg-blue-100 text-blue-700"
      : "bg-red-100 text-red-700";
  const label =
    status === "present"
      ? "Present"
      : status === "late"
      ? "Late"
      : status === "on_leave"
      ? "On Leave"
      : "Absent";
  return (
    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${color}`}>
      {label}
    </span>
  );
}

export default function AttendanceManagement() {
  const [attendance, setAttendance] = useState(mockAttendance);

  return (
    <DashboardLayout menu={supervisorMenu}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Attendance Management</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          Register Attendance
        </button>
      </div>
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="min-w-full table-auto rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Guard</th>
              <th className="px-4 py-2 text-left">Badge #</th>
              <th className="px-4 py-2 text-left">Shift</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Check In</th>
              <th className="px-4 py-2 text-left">Check Out</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendance.length > 0 ? (
              attendance.map((record) => (
                <tr key={record.id} className="border-b last:border-b-0">
                  <td className="px-4 py-2">{record.guard.name}</td>
                  <td className="px-4 py-2">{record.guard.badge_number}</td>
                  <td className="px-4 py-2">{record.shift}</td>
                  <td className="px-4 py-2">{record.date}</td>
                  <td className="px-4 py-2">{record.check_in || "—"}</td>
                  <td className="px-4 py-2">{record.check_out || "—"}</td>
                  <td className="px-4 py-2">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    <button className="text-blue-600 hover:underline text-sm">
                      View
                    </button>
                    <button className="text-indigo-600 hover:underline text-sm">
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-4 text-gray-500">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}