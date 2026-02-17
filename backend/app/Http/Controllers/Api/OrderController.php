<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        return response()->json(Order::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'table_id' => ['required', 'exists:tables,id'],
            'total_price' => ['required', 'numeric', 'min:0'],
            'status' => ['required', 'string', 'max:100'],
            'payment_type' => ['required', 'string', 'max:100'],
        ]);

        return response()->json(Order::create($validated), 201);
    }

    public function show(string $id)
    {
        return response()->json(Order::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $order = Order::findOrFail($id);
        $validated = $request->validate([
            'table_id' => ['sometimes', 'exists:tables,id'],
            'total_price' => ['sometimes', 'numeric', 'min:0'],
            'status' => ['sometimes', 'string', 'max:100'],
            'payment_type' => ['sometimes', 'string', 'max:100'],
        ]);
        $order->update($validated);

        return response()->json($order);
    }

    public function destroy(string $id)
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->noContent();
    }
}
