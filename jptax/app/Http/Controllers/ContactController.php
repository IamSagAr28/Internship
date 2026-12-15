<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Models\Lead;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'message' => 'required|string|max:1000',
        ]);

        $lead = Lead::create($validated);

        try {
            Mail::raw(
                "New Contact Form Submission from Website:\n\n" .
                "Name: {$lead->name}\n" .
                "Email: {$lead->email}\n" .
                "Phone: " . ($lead->phone ?? 'N/A') . "\n\n" .
                "Message:\n{$lead->message}",
                function ($mail) use ($lead) {
                    $mail->to(config('mail.from.address', 'info@jptaxaccountings.com'))
                         ->replyTo($lead->email, $lead->name)
                         ->subject("New Website Contact: {$lead->name}");
                }
            );
        } catch (\Exception $e) {
            \Log::error("Failed to send contact email: " . $e->getMessage());
        }

        return back()->with('success', 'Thank you! We have received your message and will be in touch within 24 hours.');
    }
}
