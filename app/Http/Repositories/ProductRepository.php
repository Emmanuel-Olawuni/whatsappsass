<?php

namespace App\Http\Repositories;

use App\Models\Products;
use Illuminate\Support\Facades\Storage;

class ProductRepository
{
    public function createProduct($data, $request)
    {
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $data['is_active'] = $data['is_active'] === 'active';

        $product = $request->user()->products()->create($data);

        return $product;
    }
    public function fetchProducts($request)
    {
        $userProducts = Products::where('user_id', $request->user()->id)->get();
        return $userProducts;
    }
    public function updateProduct($id, $data, $request)
    {
        $product = Products::findOrFail($id);

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        } else {
            unset($data['image']);
        }

        $data['is_active'] = $data['is_active'] === 'active';

        $product->update($data);

        return $product;
    }

    public function deleteProduct($id)
    {
        $product = Products::findOrFail($id);

        // Delete image if exists
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return true;
    }
}
