<?php

namespace App\Http\Controllers;

use App\Http\Repositories\BusinessRepository;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Bus;

class DashboardController extends Controller

{
    protected $businessRepository;
    public function __construct(BusinessRepository $businessRepository)
    {
        $this->businessRepository = $businessRepository;
    }
    public function index(Request $request)
    {

        $data =  $this->businessRepository->getBusinessStats($request);

        return inertia('Dashboard', $data);
    }
}
