import React, { useState } from "react";
import AdminLayout from "@/layouts/dashboard-layout";

const ShiftManagement = () => {
  const [shifts, setShifts] = useState([
    {
      id: 1,
      name: "Day Shift",
      time: "06:00 - 18:00",
      subShifts: [
        { id: 11, name: "Morning Patrol", time: "06:00 - 12:00" },
        { id: 12, name: "Afternoon Patrol", time: "12:00 - 18:00" },
      ],
      rotation: "Weekly",
    },
    {
      id: 2,
      name: "Night Shift",
      time: "18:00 - 06:00",
      subShifts: [
        { id: 21, name: "Evening Patrol", time: "18:00 - 00:00" },
        { id: 22, name: "Midnight Patrol", time: "00:00 - 06:00" },
      ],
      rotation: "Bi-weekly",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);
  const [newSubShift, setNewSubShift] = useState({ name: "", time: "" });

  // Add new sub-shift
  const handleAddSubShift = () => {
    const updated = shifts.map((shift) =>
      shift.id === selectedShift.id
        ? {
            ...shift,
            subShifts: [
              ...shift.subShifts,
              {
                id: Date.now(),
                name: newSubShift.name,
                time: newSubShift.time,
              },
            ],
          }
        : shift
    );
    setShifts(updated);
    setNewSubShift({ name: "", time: "" });
    setIsModalOpen(false);
  };

  // Delete sub-shift
  const handleDeleteSubShift = (shiftId, subShiftId) => {
    const updated = shifts.map((shift) =>
      shift.id === shiftId
        ? {
            ...shift,
            subShifts: shift.subShifts.filter((s) => s.id !== subShiftId),
          }
        : shift
    );
    setShifts(updated);
    setIsDeleteModalOpen(false);
  };

  // Update rotation type
  const handleRotationChange = (shiftId, rotation) => {
    const updated = shifts.map((shift) =>
      shift.id === shiftId ? { ...shift, rotation } : shift
    );
    setShifts(updated);
  };

  return (
    <AdminLayout title="Shift Management">
    <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">Shift Management</h1>

      {shifts.map((shift) => (
        <div key={shift.id} className="mb-6 bg-white rounded-lg shadow p-4">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-semibold">{shift.name}</h2>
            <span className="text-sm text-gray-500">{shift.time}</span>
          </div>

          {/* Rotation Selector */}
          <div className="mb-3">
            <label className="text-sm font-medium text-gray-600">
              Rotation:
            </label>
            <select
              value={shift.rotation}
              onChange={(e) =>
                handleRotationChange(shift.id, e.target.value)
              }
              className="ml-2 px-3 py-1 border rounded-lg text-sm"
            >
              <option value="Weekly">Weekly</option>
              <option value="Bi-weekly">Bi-weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Custom">Custom</option>
            </select>
          </div>

          {/* Sub-shifts */}
          <ul className="space-y-2">
            {shift.subShifts.map((sub) => (
              <li
                key={sub.id}
                className="flex justify-between items-center border rounded p-2"
              >
                <span>
                  {sub.name} –{" "}
                  <span className="text-gray-500">{sub.time}</span>
                </span>
                <button
                  onClick={() => {
                    setSelectedShift(shift);
                    setIsDeleteModalOpen(sub.id);
                  }}
                  className="text-red-600 text-sm"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => {
              setSelectedShift(shift);
              setIsModalOpen(true);
            }}
            className="mt-3 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm shadow"
          >
            + Add Sub-shift
          </button>
        </div>
      ))}

      {/* Add Sub-shift Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h3 className="text-lg font-bold mb-4">Add Sub-shift</h3>
            <input
              type="text"
              placeholder="Sub-shift Name"
              value={newSubShift.name}
              onChange={(e) =>
                setNewSubShift({ ...newSubShift, name: e.target.value })
              }
              className="w-full mb-3 px-3 py-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Time (e.g., 08:00 - 12:00)"
              value={newSubShift.time}
              onChange={(e) =>
                setNewSubShift({ ...newSubShift, time: e.target.value })
              }
              className="w-full mb-3 px-3 py-2 border rounded-lg"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubShift}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-80 shadow-lg">
            <h3 className="text-lg font-bold mb-4 text-red-600">
              Confirm Deletion
            </h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete this sub-shift?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  handleDeleteSubShift(
                    selectedShift.id,
                    isDeleteModalOpen
                  )
                }
                className="px-4 py-2 bg-red-600 text-white rounded-lg shadow"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </AdminLayout>
  );
};

export default ShiftManagement;
