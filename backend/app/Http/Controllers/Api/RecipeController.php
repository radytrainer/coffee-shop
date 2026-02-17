<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Recipe;
use Illuminate\Http\Request;

class RecipeController extends Controller
{
    public function index()
    {
        return response()->json(Recipe::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'ingredient_id' => ['required', 'exists:ingredients,id'],
            'amount' => ['required', 'numeric', 'min:0'],
        ]);

        $recipe = Recipe::updateOrCreate(
            [
                'product_id' => $validated['product_id'],
                'ingredient_id' => $validated['ingredient_id'],
            ],
            ['amount' => $validated['amount']]
        );

        return response()->json($recipe, 201);
    }

    public function show(string $productId, string $ingredientId)
    {
        $recipe = Recipe::where('product_id', $productId)
            ->where('ingredient_id', $ingredientId)
            ->firstOrFail();

        return response()->json($recipe);
    }

    public function update(Request $request, string $productId, string $ingredientId)
    {
        $recipe = Recipe::where('product_id', $productId)
            ->where('ingredient_id', $ingredientId)
            ->firstOrFail();

        $validated = $request->validate([
            'amount' => ['required', 'numeric', 'min:0'],
        ]);

        $recipe->update($validated);

        return response()->json($recipe);
    }

    public function destroy(string $productId, string $ingredientId)
    {
        $recipe = Recipe::where('product_id', $productId)
            ->where('ingredient_id', $ingredientId)
            ->firstOrFail();
        $recipe->delete();

        return response()->noContent();
    }
}
