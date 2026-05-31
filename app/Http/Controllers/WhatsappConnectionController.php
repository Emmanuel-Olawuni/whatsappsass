<?php

namespace App\Http\Controllers;

use App\Models\WhatsappConnection;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

class WhatsappConnectionController extends Controller
{
    public function connect()
    {
        $appId = config('services.meta.app_id');
        $redirectUri = route('whatsapp.callback');

        $url = "https://www.facebook.com/v18.0/dialog/oauth?" . http_build_query([
            'client_id' => $appId,
            'redirect_uri' => $redirectUri,
            'scope' => 'whatsapp_business_management,whatsapp_business_messaging',
            'response_type' => 'code',
            'state' => csrf_token(), // Security measure
        ]);

        return redirect($url);
    }

    // Step 2: Handle callback from Meta
    public function callback(Request $request)
    {
        // Get the authorization code
        $code = $request->code;

        // Exchange code for access token
        $response = Http::get('https://graph.facebook.com/v18.0/oauth/access_token', [
            'client_id' => config('services.meta.app_id'),
            'client_secret' => config('services.meta.app_secret'),
            'redirect_uri' => route('whatsapp.callback'),
            'code' => $code,
        ]);

        $data = $response->json();
        $accessToken = $data['access_token'];

        // Get WhatsApp Business Account details
        $wabaResponse = Http::withToken($accessToken)
            ->get('https://graph.facebook.com/v18.0/me/businesses');

        $wabaData = $wabaResponse->json();

        // Store connection in database
        Auth::user()->business->whatsappConnection()->create([
            'phone_number_id' => $wabaData['phone_number_id'],
            'waba_id' => $wabaData['id'],
            'access_token' => encrypt($accessToken), // Encrypt for security
            'platform_user_id' => $wabaData['id'],
            'is_active' => true,
            'connected_at' => now(),
        ]);

        return redirect('/dashboard')->with('success', 'WhatsApp connected successfully!');
    }
}
