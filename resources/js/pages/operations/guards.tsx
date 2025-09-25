import React, { useState } from "react";
import DashboardLayout from "@/layouts/dashboardLayouts/superadmin-layout";
import { Link } from "@inertiajs/react";

const mockGuards = [
  {
    id: 1,
    name: "John Doe",
    client: "Acme Corp",
    assignment: "Main Gate",
    shift: "Day Shift",
    equipment: ["Radio", "Baton"],
    canine: { name: "Rex", breed: "German Shepherd" },
  },
  {
    id: 2,
    name: "Jane Smith",
    client: "Beta Logistics",
    assignment: "Warehouse B",
    shift: "Night Shift",
    equipment: ["Radio"],
    canine: null,
  },
  {
    id: 3,
    name: "Samuel Lee",
    client: "Acme Corp",
    assignment: "Parking Lot",
    shift: "Day Shift",
    equipment: ["Radio", "Pepper Spray"],
    canine: { name: "Bolt", breed: "Belgian Malinois" },
  },
];

export default function GuardsManagement() {
  const [guards, setGuards] = useState(mockGuards);

  return (
    <DashboardLayout title="Guards Management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Guards</h2>
        <Link
          href="#"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Guard
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="min-w-full table-auto rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Client</th>
              <th className="px-4 py-2 text-left">Assignment</th>
              <th className="px-4 py-2 text-left">Shift</th>
              <th className="px-4 py-2 text-left">Equipment</th>
              <th className="px-4 py-2 text-left">Canine</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {guards.length > 0 ? (
              guards.map((guard) => (
                <tr key={guard.id} className="border-b last:border-b-0">
                  <td className="px-4 py-2">{guard.name}</td>
                  <td className="px-4 py-2">{guard.client}</td>
                  <td className="px-4 py-2">{guard.assignment}</td>
                  <td className="px-4 py-2">{guard.shift}</td>
                  <td className="px-4 py-2">
                    {guard.equipment && guard.equipment.length > 0
                      ? guard.equipment.join(", ")
                      : "—"}
                  </td>
                  <td className="px-4 py-2">
                    {guard.canine
                      ? `${guard.canine.name} (${guard.canine.breed})`
                      : "—"}
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    <Link
                      href="#"
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() =>
                        setGuards(guards.filter((g) => g.id !== guard.id))
                      }
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">
                  No guards found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}