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

// Mock data for guards
const mockGuards = [
  {
    id: 1,
    name: "John Banda",
    badge_number: "G-001",
    rank: "Sergeant",
    status: "active",
    client: "Acme Corp",
    canine: { name: "Rex", breed: "German Shepherd" },
    shift: "Day",
    equipment: ["Radio", "Baton"],
    phone: "0999-123456",
  },
  {
    id: 2,
    name: "Mary Phiri",
    badge_number: "G-002",
    rank: "Officer",
    status: "on_leave",
    client: "Beta Logistics",
    canine: null,
    shift: "Night",
    equipment: ["Radio"],
    phone: "0999-654321",
  },
  {
    id: 3,
    name: "James Kamanga",
    badge_number: "G-003",
    rank: "Officer",
    status: "active",
    client: "Acme Corp",
    canine: { name: "Bolt", breed: "Belgian Malinois" },
    shift: "Day",
    equipment: ["Radio", "Pepper Spray"],
    phone: "0999-987654",
  },
];

function StatusBadge({ status }) {
  const color =
    status === "active"
      ? "bg-green-100 text-green-700"
      : status === "on_leave"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-gray-100 text-gray-700";
  const label =
    status === "active"
      ? "Active"
      : status === "on_leave"
      ? "On Leave"
      : "Inactive";
  return (
    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${color}`}>
      {label}
    </span>
  );
}

export default function GuardsManagement() {
  const [guards, setGuards] = useState(mockGuards);
  const [selectedGuard, setSelectedGuard] = useState(null);

  return (
    <DashboardLayout menu={supervisorMenu}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Guard Management</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          Add Guard
        </button>
      </div>
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="min-w-full table-auto rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Badge #</th>
              <th className="px-4 py-2 text-left">Rank</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Client</th>
              <th className="px-4 py-2 text-left">Shift</th>
              <th className="px-4 py-2 text-left">Canine</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {guards.length > 0 ? (
              guards.map((guard) => (
                <tr key={guard.id} className="border-b last:border-b-0">
                  <td className="px-4 py-2">{guard.name}</td>
                  <td className="px-4 py-2">{guard.badge_number}</td>
                  <td className="px-4 py-2">{guard.rank}</td>
                  <td className="px-4 py-2">
                    <StatusBadge status={guard.status} />
                  </td>
                  <td className="px-4 py-2">{guard.client}</td>
                  <td className="px-4 py-2">{guard.shift}</td>
                  <td className="px-4 py-2">
                    {guard.canine
                      ? `${guard.canine.name} (${guard.canine.breed})`
                      : "—"}
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    <button
                      className="text-blue-600 hover:underline text-sm"
                      onClick={() => setSelectedGuard(guard)}
                    >
                      View
                    </button>
                    <button
                      className="text-red-600 hover:underline text-sm"
                      onClick={() =>
                        setGuards(guards.filter((g) => g.id !== guard.id))
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-4 text-gray-500">
                  No guards found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Guard Details Modal */}
      {selectedGuard && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl"
              onClick={() => setSelectedGuard(null)}
              title="Close"
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-2">{selectedGuard.name}</h2>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Badge #:</span> {selectedGuard.badge_number}
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Rank:</span> {selectedGuard.rank}
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Status:</span>{" "}
              <StatusBadge status={selectedGuard.status} />
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Client:</span> {selectedGuard.client}
              <button className="ml-2 text-blue-600 underline text-xs">Assign</button>
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Shift:</span> {selectedGuard.shift}
              <button className="ml-2 text-blue-600 underline text-xs">Assign</button>
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Canine:</span>{" "}
              {selectedGuard.canine
                ? `${selectedGuard.canine.name} (${selectedGuard.canine.breed})`
                : "—"}
              <button className="ml-2 text-blue-600 underline text-xs">Assign</button>
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Equipment:</span>{" "}
              {selectedGuard.equipment && selectedGuard.equipment.length > 0
                ? selectedGuard.equipment.join(", ")
                : "—"}
              <button className="ml-2 text-blue-600 underline text-xs">Assign</button>
            </div>
            <div className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">Phone:</span> {selectedGuard.phone}
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={() => setSelectedGuard(null)}
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
                Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}