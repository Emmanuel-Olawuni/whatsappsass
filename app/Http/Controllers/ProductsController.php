<?php

namespace App\Http\Controllers;

use App\Http\Repositories\ProductRepository;
use App\Http\Requests\ProductRequest;
use App\Models\Products;
use Illuminate\Http\Request;

class ProductsController extends Controller
{
    public $productRepository;
    public function __construct(ProductRepository $productRepository)
    {
        $this->productRepository = $productRepository;
    }
    /**
     * Display a listing of the resource.
     */


    public function index(Request $request)
    {
        $products = $this->productRepository->fetchProducts($request);
        return inertia('Products', [
            'products' => $products
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(ProductRequest $request) {}

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        $data = $request->validated();
        $this->productRepository->createProduct($data, $request);

        return redirect()->back();
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(ProductRequest $request, $id)
    {
        $data = $request->validated();
        $this->productRepository->updateProduct($id, $data, $request);

        return redirect()->back();
    }

    public function destroy($id)
    {
        $this->productRepository->deleteProduct($id);

        return redirect()->back();
    }
}
