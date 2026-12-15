<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Document;
use App\Models\EngagementLetter;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $documents = Document::where('user_id', $user->id)->latest()->get();
        $engagementLetter = EngagementLetter::where('email', $user->email)->first();

        return view('dashboard', compact('user', 'documents', 'engagementLetter'));
    }

    public function upload(Request $request)
    {
        $request->validate([
            'document' => 'required|file|max:10240', // 10MB limit
            'type' => 'required|string',
        ]);

        if ($request->hasFile('document')) {
            $file = $request->file('document');
            $path = $file->store('documents/' . Auth::id(), 'public');

            Document::create([
                'user_id' => Auth::id(),
                'name' => $file->getClientOriginalName(),
                'path' => $path,
                'size' => round($file->getSize() / 1024, 2) . ' KB',
                'type' => $request->type,
                'is_client_uploaded' => true,
            ]);

            return back()->with('success', 'Document uploaded successfully.');
        }

        return back()->with('error', 'Upload failed.');
    }
}
