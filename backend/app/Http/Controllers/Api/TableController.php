<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DiningTable;
use Illuminate\Http\Request;

class TableController extends Controller
{
    public function index()
    {
        return response()->json(DiningTable::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'qr_code' => ['required', 'string', 'max:255', 'unique:tables,qr_code'],
        ]);

        return response()->json(DiningTable::create($validated), 201);
    }

    public function show(string $id)
    {
        return response()->json(DiningTable::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $table = DiningTable::findOrFail($id);
        $validated = $request->validate([
            'qr_code' => ['sometimes', 'string', 'max:255', 'unique:tables,qr_code,' . $table->id],
        ]);
        $table->update($validated);

        return response()->json($table);
    }

    public function destroy(string $id)
    {
        $table = DiningTable::findOrFail($id);
        $table->delete();

        return response()->noContent();
    }
}
