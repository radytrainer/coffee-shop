<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    public function index()
    {
        return response()->json(OrderItem::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => ['required', 'exists:orders,id'],
            'product_id' => ['required', 'exists:products,id'],
            'size' => ['required', 'in:small,medium,large'],
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $item = OrderItem::updateOrCreate(
            [
                'order_id' => $validated['order_id'],
                'product_id' => $validated['product_id'],
                'size' => $validated['size'],
            ],
            ['qty' => $validated['qty']]
        );

        return response()->json($item, 201);
    }

    public function show(string $orderId, string $productId, string $size)
    {
        $item = OrderItem::where('order_id', $orderId)
            ->where('product_id', $productId)
            ->where('size', $size)
            ->firstOrFail();

        return response()->json($item);
    }

    public function update(Request $request, string $orderId, string $productId, string $size)
    {
        $item = OrderItem::where('order_id', $orderId)
            ->where('product_id', $productId)
            ->where('size', $size)
            ->firstOrFail();

        $validated = $request->validate([
            'size' => ['sometimes', 'in:small,medium,large'],
            'qty' => ['sometimes', 'integer', 'min:1'],
        ]);

        $item->update($validated);

        return response()->json($item->fresh());
    }

    public function destroy(string $orderId, string $productId, string $size)
    {
        $item = OrderItem::where('order_id', $orderId)
            ->where('product_id', $productId)
            ->where('size', $size)
            ->firstOrFail();
        $item->delete();

        return response()->noContent();
    }
}
