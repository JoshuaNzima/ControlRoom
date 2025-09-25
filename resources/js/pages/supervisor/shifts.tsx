import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import DashboardLayout from "@/layouts/dashboardLayouts/supervisor-layout";

export default function Shifts() {
  const [showModal, setShowModal] = useState(false);

  // Mock data
  const shifts = [
    { id: 1, type: "Day", name: "Morning", start: "06:00", end: "14:00", rotational: false },
    { id: 2, type: "Day", name: "Afternoon", start: "14:00", end: "22:00", rotational: false },
    { id: 3, type: "Night", name: "Night Shift", start: "22:00", end: "06:00", rotational: true },
  ];

  return (
    <DashboardLayout title="Shift Management">
      <Head title="Shift Management" />
      <div className="min-h-screen bg-gray-100 flex">


        {/* Main */}
        <main className="flex-1 p-6">
          <header className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Shift Management</h1>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
            >
              Add Sub-shift
            </button>
          </header>

          {/* Shifts Table */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="p-3">Type</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Start</th>
                  <th className="p-3">End</th>
                  <th className="p-3">Rotation</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shifts.map((shift) => (
                  <tr key={shift.id} className="border-t">
                    <td className="p-3">{shift.type}</td>
                    <td className="p-3">{shift.name}</td>
                    <td className="p-3">{shift.start}</td>
                    <td className="p-3">{shift.end}</td>
                    <td className="p-3">
                      {shift.rotational ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-sm">
                          Rotational
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                          Fixed
                        </span>
                      )}
                    </td>
                    <td className="p-3 flex gap-2">
                      <button className="px-3 py-1 bg-yellow-400 rounded-lg shadow hover:bg-yellow-500">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-500 text-white rounded-lg shadow hover:bg-red-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6">
            <h2 className="text-xl font-bold mb-4">Add Sub-shift</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Shift Type</label>
                <select className="w-full border p-2 rounded-lg">
                  <option>Day</option>
                  <option>Night</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input type="text" className="w-full border p-2 rounded-lg" placeholder="e.g. Morning" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Start Time</label>
                  <input type="time" className="w-full border p-2 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium">End Time</label>
                  <input type="time" className="w-full border p-2 rounded-lg" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="rotational" />
                <label htmlFor="rotational">Rotational</label>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
