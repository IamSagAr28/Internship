<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Lead;
use App\Models\Appointment;
use App\Models\EngagementLetter;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function index()
    {
        // Simple security: only allow a specific email or admin flag
        // For now, we'll just allow the demo client or anyone for this demo
        $leads = Lead::latest()->get();
        $appointments = Appointment::latest()->get();
        $letters = EngagementLetter::latest()->get();

        return view('admin.dashboard', compact('leads', 'appointments', 'letters'));
    }
}
