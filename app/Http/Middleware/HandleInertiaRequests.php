<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'email_verified_at' => $request->user()->email_verified_at,
                    'business_name' => $request->user()->business_name,
                    'phone_number' => $request->user()->phone_number,
                    'location' => $request->user()->location,
                    'business' => $request->user()->business ? [
                        'id' => $request->user()->business->id,
                        'name' => $request->user()->business->name,
                        'email' => $request->user()->business->email,
                        'phone' => $request->user()->business->phone,
                        'timezone' => $request->user()->business->timezone,
                        'currency' => $request->user()->business->currency,
                    ] : null,

                ] : null,
            ],

            'ziggy' => fn() => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
        ];
    }
}
