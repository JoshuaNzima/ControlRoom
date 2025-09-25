<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');


Route::middleware(['auth:web', 'role:super-admin'])->group(function () {
    Route::get('super-admin/', function () {
        return Inertia::render('dashboards/super-admin');
    })->name('super-admin.dashboard');
    Route::get('super-admin/attendance', function () {
        return Inertia::render('operations/attendance');
    })->name('super-admin.attendance');
    Route::resource('super-admin/roles', RoleController::class);
    });
    Route::get('super-admin/shifts', function () {
        return Inertia::render('operations/shifts');
    })->name('super-admin.shifts');
    Route::get('super-admin/holidays', function () {
        return Inertia::render('operations/holidays');
    })->name('super-admin.holidays');
    Route::get('super-admin/guards', function () {
        return Inertia::render('operations/guards');
    })->name('super-admin.employees');
    Route::get('super-admin/departments', function () {
        return Inertia::render('operations/departments');
    })->name('super-admin.departments');
    Route::get('super-admin/users', function () {
        return Inertia::render('super-admin/users');
    })->name('super-admin.users');

Route::middleware(['auth:web', 'role:supervisor'])->group(function () {
    Route::get('supervisor/', function () {
        return Inertia::render('dashboards/supervisor');
    })->name('supervisor.dashboard');
    Route::get('supervisor/assignments', function () {
        return Inertia::render('supervisor/assignments');
    })->name('supervisor.assignments');
    Route::get('supervisor/clients', function () {
        return Inertia::render('supervisor/clients');
    })->name('supervisor.clients');
    Route::get('supervisor/canines', function () {
        return Inertia::render('supervisor/canines');
    })->name('supervisor.canines');
    Route::get('supervisor/reports', function () {
        return Inertia::render('supervisor/reports');
    })->name('supervisor.reports');
    Route::get('supervisor/incidents', function () {
        return Inertia::render('supervisor/incidents');
    })->name('supervisor.incidents');
    Route::get('supervisor/notifications', function () {
        return Inertia::render('supervisor/notifications');
    })->name('supervisor.notifications');
    Route::get('supervisor/shifts', function () {
        return Inertia::render('supervisor/shifts');
    })->name('shifts');
    Route::get('supervisor/guards', function () {
        return Inertia::render('supervisor/guards');
    })->name('supervisor.guards');
    Route::get('supervisor/attendance', function () {
        return Inertia::render('supervisor/attendance');
    })->name('supervisor.attendance');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
