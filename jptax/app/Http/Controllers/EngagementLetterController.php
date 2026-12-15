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
        ]);

        // Automatically create or fetch the user account
        $user = User::firstOrCreate(
            ['email' => $validated['email']],
            [
                'name' => $validated['name'],
                'password' => Hash::make('password123'),
            ]
        );

        $engagementLetter = EngagementLetter::create(array_merge($validated, [
            'user_id' => $user->id
        ]));

        // Log the user in immediately
        Auth::login($user);

        return response()->json([
            'message' => 'Engagement letter signed and account secured! Redirecting to your dashboard...',
            'redirect' => route('dashboard'),
        ]);
    }
}
