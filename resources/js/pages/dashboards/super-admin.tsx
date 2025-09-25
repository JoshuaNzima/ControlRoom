import React from 'react';
import DashboardLayout from '@/layouts/dashboardLayouts/superadmin-layout';

const superAdminMenu = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Users', path: '/users' },
    { name: 'System Logs', path: '/logs' },
    { name: 'Settings', path: '/settings' },
    { name: 'Reports', path: '/reports' },
];

export default function SuperAdminDashboard() {
    return (
        <DashboardLayout menu={superAdminMenu}>
            <div className="p-6 bg-white border-b border-gray-200 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Super Admin Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Users</h2>
                        <p>Manage users, roles, and permissions.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">System Logs</h2>
                        <p>View recent activity and system logs.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Settings</h2>
                        <p>Configure application settings.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Reports</h2>
                        <p>Generate and download reports.</p>
                    </div>
                </div>
            </div>
         </DashboardLayout>
    );
}