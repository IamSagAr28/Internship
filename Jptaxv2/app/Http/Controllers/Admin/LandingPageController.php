<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class LandingPageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pages = \App\Models\LandingPage::orderBy('sort_order')->orderBy('created_at', 'desc')->get();
        return view('admin.landing_pages.index', compact('pages'));
    }

    public function create()
    {
        return view('admin.landing_pages.form', ['page' => new \App\Models\LandingPage()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:landing_pages',
            'status' => 'required|in:draft,published',
            'page_type' => 'required|in:general,service,location',
            'parent_menu' => 'nullable|in:individual-tax,online-payroll,locations',
            'sort_order' => 'nullable|integer',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'schema_script' => 'nullable|string',
            'hero_data' => 'nullable|array',
            'features_data' => 'nullable|array',
            'services_data' => 'nullable|array',
            'faqs_data' => 'nullable|array',
        ]);

        if ($request->hasFile('hero_image')) {
            $path = $request->file('hero_image')->store('landing-pages', 'public');
            $data['hero_data']['image'] = $path;
        }

        \App\Models\LandingPage::create($data);

        return redirect()->route('admin.landing-pages.index')->with('success', 'Landing page created successfully.');
    }

    public function edit(string $id)
    {
        $page = \App\Models\LandingPage::findOrFail($id);
        return view('admin.landing_pages.form', compact('page'));
    }

    public function update(Request $request, string $id)
    {
        $page = \App\Models\LandingPage::findOrFail($id);
        
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:landing_pages,slug,' . $id,
            'status' => 'required|in:draft,published',
            'page_type' => 'required|in:general,service,location',
            'parent_menu' => 'nullable|in:individual-tax,online-payroll,locations',
            'sort_order' => 'nullable|integer',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'schema_script' => 'nullable|string',
            'hero_data' => 'nullable|array',
            'features_data' => 'nullable|array',
            'services_data' => 'nullable|array',
            'faqs_data' => 'nullable|array',
        ]);

        if ($request->hasFile('hero_image')) {
            $path = $request->file('hero_image')->store('landing-pages', 'public');
            $data['hero_data']['image'] = $path;
        }

        $page->update($data);

        return redirect()->route('admin.landing-pages.index')->with('success', 'Landing page updated successfully.');
    }

    public function destroy(string $id)
    {
        $page = \App\Models\LandingPage::findOrFail($id);
        $page->delete();
        
        return redirect()->route('admin.landing-pages.index')->with('success', 'Landing page deleted.');
    }
}
