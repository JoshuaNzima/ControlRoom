import DashboardLayout from '@/layouts/dashboard-layout';
import React from 'react';

const title = "Attendance Management";

export default function Attendance() {
    return (
        <DashboardLayout title="Attendance Management">
            <div className="p-6 bg-white border-b border-gray-200 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Attendance Management</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Check-In/Check-Out</h2>
                        <p>Manage employee check-ins and check-outs.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded shadow">
                        <h2 className="text-lg font-semibold mb-2">Attendance Reports</h2>  
                        <p>Generate and view attendance reports.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}