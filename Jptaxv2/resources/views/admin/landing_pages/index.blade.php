@extends('admin.layouts.app')

@section('header_title', 'Landing Pages')

@section('content')
    <div class="flex justify-between items-center mb-6">
        <h3 class="text-lg font-bold text-navy">Landing Page List</h3>
        <a href="{{ route('admin.landing-pages.create') }}" class="bg-copper hover:bg-copper/90 text-white font-semibold py-2 px-4 rounded transition-colors text-sm">
            + Create New
        </a>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left">
                <thead class="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200">
                    <tr>
                        <th class="px-6 py-4">Title</th>
                        <th class="px-6 py-4">Type</th>
                        <th class="px-6 py-4">Parent Menu</th>
                        <th class="px-6 py-4">Url Slug</th>
                        <th class="px-6 py-4 text-center">Status</th>
                        <th class="px-6 py-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    @forelse($pages as $page)
                        <tr class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4 text-sm font-semibold text-navy">{{ $page->title }}</td>
                            <td class="px-6 py-4 text-sm text-gray-600">
                                <span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium
                                    @if($page->page_type === 'service') bg-blue-100 text-blue-800
                                    @elseif($page->page_type === 'location') bg-purple-100 text-purple-800
                                    @else bg-gray-100 text-gray-800 @endif">
                                    {{ ucfirst($page->page_type) }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-sm text-gray-600">
                                @if($page->parent_menu)
                                    <span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-copper/10 text-copper">
                                        {{ str_replace('-', ' ', ucfirst($page->parent_menu)) }}
                                    </span>
                                @else
                                    <span class="text-gray-400">-</span>
                                @endif
                            </td>
                            <td class="px-6 py-4 text-sm text-gray-600 font-mono text-xs">/{{ $page->slug }}</td>
                            <td class="px-6 py-4 text-center">
                                @if($page->status === 'published')
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        Published
                                    </span>
                                @else
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                        Draft
                                    </span>
                                @endif
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex justify-end gap-2">
                                    <a href="{{ url('/') }}/{{ ltrim($page->slug, '/') }}" target="_blank" class="text-blue-600 hover:text-blue-900 text-sm">View</a>
                                    <a href="{{ route('admin.landing-pages.edit', $page->id) }}" class="text-copper hover:text-copper/80 text-sm font-semibold">Edit</a>
                                    <form action="{{ route('admin.landing-pages.destroy', $page->id) }}" method="POST" class="inline-block" onsubmit="return confirm('Are you sure you want to delete this page?');">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="text-red-600 hover:text-red-900 text-sm">Delete</button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="px-6 py-10 text-center text-gray-400 italic">No landing pages found. Create one to get started.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
@endsection
