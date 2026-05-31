<?php

namespace App\Http\Repositories;

use App\Models\Business;
use Illuminate\Http\Request;

class BusinessRepository
{
    public function findByOwnerId(int $ownerId): ?Business
    {
        return Business::where('owner_id', $ownerId)->first();
    }
    public function getBusinessStats(Request $request): array
    {
        $business = $request->user()->business;
        $productsCounts = $request->user()->products()->count();


        return [
            'business' => $business,
            'stats' => [
                'total_orders' => 10,
                'total_revenue' => 10,
                'total_customers' => 25,
                'whatsapp_connected' => $business->isWhatsappConnected() ?? false,
            ],
            'products_count' => $productsCounts,
        ];
    }
}
