<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\EngagementLetter;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class EngagementLetterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'signature_type' => 'required|string|in:draw,type,upload',
            'signature_data' => 'required|string',
            'pdf_file' => 'required|file|mimes:pdf|max:10240', // Max 10MB
        ]);

        // Automatically create or fetch the user account
        $user = User::firstOrCreate(
            ['email' => $validated['email']],
            [
                'name' => $validated['name'],
                'password' => Hash::make('password123'),
            ]
        );

        // Store the uploaded PDF
        $pdfPath = null;
        if ($request->hasFile('pdf_file')) {
            $pdfPath = $request->file('pdf_file')->store('engagements', 'public');
        }

        $engagementLetter = EngagementLetter::create(array_merge($validated, [
            'user_id' => $user->id,
            'pdf_path' => $pdfPath
        ]));

        // Log the user in immediately
        Auth::login($user);

        // Send Email
        try {
            \Illuminate\Support\Facades\Mail::to('info@jptaxaccountings.com')
                ->cc($user->email)
                ->send(new \App\Mail\SignedEngagementLetterMail($engagementLetter));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Failed to send engagement letter email: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Engagement letter signed and account secured! Redirecting to your dashboard...',
            'redirect' => route('dashboard'),
        ]);
    }
}
