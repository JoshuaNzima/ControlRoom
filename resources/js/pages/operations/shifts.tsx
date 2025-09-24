import DashboardLayout from '@/layouts/dashboard-layout';
import React from 'react';

const title = "Shift Management";

export default function Shifts() {
    return (
        <DashboardLayout title="Shift Management">
            <div className="p-6 bg-white border-b border-gray-200 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Shift Management</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Create Shifts</h2>
                        <p>Define and manage employee shifts.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Shift Schedules</h2>
                        <p>View and edit shift schedules.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}