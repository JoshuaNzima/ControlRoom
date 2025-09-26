<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Guard;

class GuardController extends Controller
{
    public function index()
    {
      return guard::with('client', 'shift', 'canine')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'rank' => 'required|string|max:255',
            'shift' => 'required|string|max:255',
            'status' => 'required|string|max:255',
        ]);

        $guard = Guard::create($request->all());

        return response()->json(['message' => 'Guard created successfully', 'guard' => $guard], 201);
    }

    public function assignToClient(Request $request, Guard $guard)
    {
      $clientId = $request->validate([
            'client_id' => 'required|exists:clients,id',
      ])['client_id'];

      $guard->client_id = $clientId;
      $guard->save();

        return response()->json(['message' => 'Guard assigned to client successfully', 
        'guard' => $guard->load('client')], 200);
    }
}
