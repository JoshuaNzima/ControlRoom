<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index()
    {
        return client::all()->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name',
            'email',
            'phone',
            'location',
            'type',
            'status',
        ]);

        $client = Client::create($request->validated());
        return response()->json(['message' => 'Client created succesfully', 'client' => $client], 201);
    }
}
