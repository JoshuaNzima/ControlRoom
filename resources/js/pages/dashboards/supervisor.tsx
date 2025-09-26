import React from "react";
import { Head } from "@inertiajs/react";
import DashboardLayout from "@/layouts/dashboardLayouts/supervisor-layout";

const supervisorMenu = [
  { name: "Dashboard", path: "/supervisor" },
  { name: "Attendance", path: "/supervisor/attendance" },
  { name: "Guards", path: "/supervisor/guards" },
  { name: "Shifts", path: "/supervisor/shifts" },
  { name: "Reports", path: "/supervisor/reports" },
];

export default function SupervisorDashboard() {
  const stats = [
    { label: "Guards on Duty", value: 12 },
    { label: "Shifts Today", value: 4 },
    { label: "Pending Assignments", value: 3 },
    { label: "Canines Deployed", value: 5 },
  ];

  return (
    <>
      <Head title="Supervisor Dashboard" />
      <DashboardLayout menu={supervisorMenu} title="Supervisor Dashboard">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-gray-600">{stat.label}</h3>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Placeholder for upcoming widgets */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Quick Overview</h2>
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-gray-500">Charts or recent activity will appear here...</p>
          </div>
        </section>
      </DashboardLayout>
    </>
  );
}