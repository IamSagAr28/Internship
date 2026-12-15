<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LandingPageViewerController extends Controller
{
    public function show($slug)
    {
        $page = \App\Models\LandingPage::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        return view('dynamic-landing', compact('page'));
    }
}
