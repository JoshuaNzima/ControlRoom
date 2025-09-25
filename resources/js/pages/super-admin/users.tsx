import React from "react";
import DashboardLayout from "@/layouts/dashboardLayouts/superadmin-layout";
import { Link, usePage } from "@inertiajs/react";

export default function UserManagement() {
  const { users } = usePage().props;

  return (
    <DashboardLayout title="User Management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold"></h2>
        <Link
          href="/admin/users/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add User
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <table className="min-w-full table-auto rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Role</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users && users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="border-b last:border-b-0">
                  <td className="px-4 py-2">{user.name}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.role ?? "—"}</td>
                  <td className="px-4 py-2 space-x-2">
                    <Link
                      href={`/admin/users/${user.id}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/admin/users/${user.id}`}
                      method="delete"
                      as="button"
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}