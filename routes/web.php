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

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
