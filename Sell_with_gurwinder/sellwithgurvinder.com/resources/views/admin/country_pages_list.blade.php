<!DOCTYPE html>
<html lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>Country Landing Pages | Admin Panel</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @include('admin.link')
    <style>
        .page-badge-active { background: #d1e7dd; color: #0f5132; font-weight: 600; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; }
        .page-badge-inactive { background: #f8d7da; color: #842029; font-weight: 600; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; }
        .action-btn { display: inline-flex; align-items: center; gap: 4px; border-radius: 6px; padding: 5px 12px; font-size: 0.82rem; font-weight: 600; text-decoration: none; }
    </style>
</head>
<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
<div class="app-wrapper">
    @include('admin.header')
    <main class="app-main">
        <div class="app-content-header">
            <div class="container-fluid">
                <div class="row align-items-center">
                    <div class="col-sm-6">
                        <h3 class="mb-0"><i class="bi bi-globe text-warning me-2"></i>Country Landing Pages</h3>
                    </div>
                    <div class="col-sm-6 text-end">
                        <a href="{{ url('admin/country-pages/create') }}" class="btn btn-warning text-dark font-weight-bold shadow-sm">
                            <i class="bi bi-plus-lg me-1"></i> Create Landing Page
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <div class="app-content">
            <div class="container-fluid">
                @if(session('success'))
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <i class="bi bi-check-circle-fill me-2"></i> {{ session('success') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif

                <div class="card shadow-sm border-0">
                    <div class="card-header bg-white py-3">
                        <h5 class="card-title m-0 fw-bold">All Country Landing Pages ({{ count($countryPages) }})</h5>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                <tr>
                                    <th>#</th>
                                    <th>Country</th>
                                    <th>URL / Slug</th>
                                    <th>Status</th>
                                    <th>Created Date</th>
                                    <th class="text-end">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                @forelse($countryPages as $page)
                                    <tr>
                                        <td>{{ $loop->iteration }}</td>
                                        <td>
                                            <span class="fs-4 me-2">{{ $page->flag_emoji ?? '🌐' }}</span>
                                            <strong>{{ $page->country_name }}</strong>
                                            @if($page->country_code)
                                                <span class="badge bg-secondary ms-1">{{ $page->country_code }}</span>
                                            @endif
                                        </td>
                                        <td>
                                            <code class="text-dark bg-light px-2 py-1 rounded">/country/{{ $page->slug }}</code>
                                        </td>
                                        <td>
                                            @if($page->status)
                                                <span class="page-badge-active"><i class="bi bi-check-circle me-1"></i> Active</span>
                                            @else
                                                <span class="page-badge-inactive"><i class="bi bi-dash-circle me-1"></i> Inactive</span>
                                            @endif
                                        </td>
                                        <td class="text-muted small">
                                            {{ $page->created_at ? $page->created_at->format('M d, Y') : 'N/A' }}
                                        </td>
                                        <td class="text-end">
                                            <div class="btn-group">
                                                {{-- Direct Website Link --}}
                                                <a href="{{ url('/country/' . $page->slug) }}" target="_blank" class="btn btn-sm btn-outline-primary" title="View Live Page on Website">
                                                    <i class="bi bi-box-arrow-up-right me-1"></i> View Page
                                                </a>
                                                {{-- Toggle Active Status --}}
                                                <a href="{{ url('admin/country-pages/toggle-status/' . $page->id) }}" class="btn btn-sm {{ $page->status ? 'btn-outline-warning' : 'btn-outline-success' }}" title="Toggle Status">
                                                    <i class="bi bi-power"></i> {{ $page->status ? 'Deactivate' : 'Activate' }}
                                                </a>
                                                {{-- Edit Button --}}
                                                <a href="{{ url('admin/country-pages/edit/' . $page->id) }}" class="btn btn-sm btn-outline-dark" title="Edit Landing Page">
                                                    <i class="bi bi-pencil-square"></i> Edit
                                                </a>
                                                {{-- Delete Button --}}
                                                <a href="{{ url('admin/country-pages/delete/' . $page->id) }}" class="btn btn-sm btn-outline-danger" onclick="return confirm('Are you sure you want to delete this country landing page?');" title="Delete">
                                                    <i class="bi bi-trash"></i>
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="6" class="text-center py-5 text-muted">
                                            <i class="bi bi-globe fs-1 d-block mb-2 text-secondary"></i>
                                            <h5>No Country Landing Pages Found</h5>
                                            <p class="mb-3">Create your first country-specific landing page to showcase property services worldwide.</p>
                                            <a href="{{ url('admin/country-pages/create') }}" class="btn btn-warning text-dark font-weight-bold">
                                                <i class="bi bi-plus-lg me-1"></i> Create Landing Page
                                            </a>
                                        </td>
                                    </tr>
                                @endforelse
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    @include('admin.footer')
</div>
@include('admin.script')
</body>
</html>
