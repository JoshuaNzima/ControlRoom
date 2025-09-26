// ... existing code ...

<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Canine;

class CanineController extends Controller
{
    //
    public function index()
    {
        return Canine::with('assignments', 'guard', 'clients')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'breed' => 'required|string|max:255',
            'age' => 'required|integer|min:0',
            'color' => 'string|max:255|nullable',
        ]);

        $canine = Canine::create($request->all());

        return response()->json(['message' => 'Canine created successfully', 'canine' => $canine], 201);
    }
}
    {
        return Canine::with('assignments', 'guard', 'clients')->get();
    }
