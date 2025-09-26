<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function superAdminDashboard()
    {
        return inertia('dashboards/super-admin');
    }

    public function supervisorDashboard()
    {
        return inertia('dashboards/supervisor');
    }

    public function adminDashboard()
    {
        return inertia('dashboards/administrator');
    }
}
