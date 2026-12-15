<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Models\Appointment;

class AppointmentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'appointment_date' => 'required|date',
            'appointment_time' => 'required|string',
        ]);

        $appt = Appointment::create($validated);

        try {
            Mail::raw(
                "New Appointment Booking Request from Website:\n\n" .
                "Name: {$appt->name}\n" .
                "Email: {$appt->email}\n" .
                "Phone: " . ($appt->phone ?? 'N/A') . "\n" .
                "Requested Date: {$appt->appointment_date}\n" .
                "Requested Time: {$appt->appointment_time}",
                function ($mail) use ($appt) {
                    $mail->to(config('mail.from.address', 'info@jptaxaccountings.com'))
                         ->replyTo($appt->email, $appt->name)
                         ->subject("New Website Appointment Booking: {$appt->name}");
                }
            );
        } catch (\Exception $e) {
            \Log::error("Failed to send appointment email: " . $e->getMessage());
        }

        return back()->with('success', 'Thank you! Your appointment request has been submitted. We will confirm it shortly.');
    }
}
