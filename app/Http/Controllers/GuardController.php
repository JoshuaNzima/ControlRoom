// ... existing code ...

<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Guard;

class GuardController extends Controller
{
    public function index()
    {
      return Guard::with('clients', 'shifts', 'canines')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'badge_number' => 'required|string|unique:guards,badge_number',
            'rank' => 'nullable|string|max:255',
            'status' => 'required|in:active,on_leave,inactive',
        ]);

        $guard = Guard::create($request->all());

        return response()->json(['message' => 'Guard created successfully', 'guard' => $guard], 201);
    }

    public function assignToClient(Request $request, Guard $guard)
    {
      $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'assigned_by' => 'required|exists:users,id',
            'assignment_date' => 'nullable|date',
      ]);

      // Attach client via pivot with assignment info
      $guard->clients()->attach($validated['client_id'], [
          'assigned_by' => $validated['assigned_by'],
          'assignment_date' => $validated['assignment_date'] ?? now(),
      ]);

      return response()->json([
          'message' => 'Guard assigned to client successfully',
          'guard' => $guard->load('clients')
      ], 200);
    }
}
      ], 200);
