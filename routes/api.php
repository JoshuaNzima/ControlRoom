<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GuardController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\ShiftController;
use App\Http\Controllers\CanineController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\AssignmentController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('guards', App\Http\Controllers\GuardController::class);
Route::apiResource('clients', App\Http\Controllers\ClientController::class);
Route::apiResource('shifts', App\Http\Controllers\ShiftController::class);
Route::apiResource('canines', App\Http\Controllers\CanineController::class);
Route::apiResource('attendances', App\Http\Controllers\AttendanceController::class);
Route::apiResource('assignments', App\Http\Controllers\AssignmentController::class);


//Custom API endpoints
Route::post('guards/{guard}/assign-to-client', [GuardController::class, 'assignToClient']);
Route::post('attendances/{attendance}/mark-present', [AttendanceController::class, 'markPresent']);
Route::post('attendances/{attendance}/mark-absent', [AttendanceController::class, 'markAbsent']);
Route::post('attendances/{attendance}/mark-late', [AttendanceController::class, 'markLate']);
Route::post('attendances/{attendance}/mark-excused', [AttendanceController::class, 'markExcused']);
Route::get('guards/{guard}/attendance', [AttendanceController::class, 'getGuardAttendance']);
Route::get('shifts/{shift}/guards', [ShiftController::class, 'getShiftGuards']);
Route::get('clients/{client}/guards', [ClientController::class, 'getClientGuards']);
Route::get('canines/{canine}/assignments', [CanineController::class, 'getCanineAssignments']);
Route::get('supervisor/assignments', [AssignmentController::class, 'getSupervisorAssignments']);