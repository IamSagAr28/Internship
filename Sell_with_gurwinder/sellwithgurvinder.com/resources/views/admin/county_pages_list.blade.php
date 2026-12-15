<!DOCTYPE html>
<html lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>County Landing Pages | Admin Panel</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @include('admin.link')
    <style>
        .page-badge-active { background: #d1e7dd; color: #0f5132; font-weight: 600; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; }
        .page-badge-inactive { background: #f8d7da; color: #842029; font-weight: 600; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; }
        .county-num-pill { background: #1C1209; color: #C9A84C; font-family: Georgia, serif; font-weight: 700; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; }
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
                        <h3 class="mb-0"><i class="bi bi-map-fill text-warning me-2"></i>County Landing Pages (Central Indiana)</h3>
                    </div>
                    <div class="col-sm-6 text-end">
                        <a href="{{ url('admin/repair-county-pages') }}" class="btn btn-outline-secondary me-2 shadow-sm" title="Verify table schema, add any missing columns, and clear cache">
                            <i class="bi bi-tools me-1"></i> Repair / Sync DB
                        </a>
                        <a href="{{ url('admin/county-pages/create') }}" class="btn btn-warning text-dark font-weight-bold shadow-sm">
                            <i class="bi bi-plus-lg me-1"></i> Create County Page
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <div class="app-content">
            <div class="container-fluid">
                @if(session('error'))
                    <div class="alert alert-danger alert-dismissible fade show" role="alert">
                        <i class="bi bi-exclamation-octagon-fill me-2"></i> {{ session('error') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif
                @if(session('success'))
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <i class="bi bi-check-circle-fill me-2"></i> {{ session('success') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif

                <div class="card shadow-sm border-0">
                    <div class="card-header bg-white py-3">
                        <h5 class="card-title m-0 fw-bold">Managed County Landing Pages ({{ count($countyPages) }})</h5>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                <tr>
                                    <th>#</th>
                                    <th>County Name</th>
                                    <th>Focus Category</th>
                                    <th>URL / Slug</th>
                                    <th>Status</th>
                                    <th class="text-end">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                @forelse($countyPages as $page)
                                    <tr>
                                        <td>
                                            <span class="county-num-pill">{{ $page->badge_num ?: sprintf('%02d of 09', $loop->iteration) }}</span>
                                        </td>
                                        <td>
                                            <span class="fs-5 me-1">{{ $page->badge_emoji ?: '🏡' }}</span>
                                            <strong>{{ $page->county_name }}</strong>
                                        </td>
                                        <td>
                                            <span class="badge bg-dark text-warning border border-warning px-2 py-1 fs-6">
                                                {{ $page->badge_text ?: 'Real Estate Listings' }}
                                            </span>
                                        </td>
                                        <td>
                                            <div>
                                                <span class="text-muted small">Original:</span>
                                                <code class="text-dark bg-light px-2 py-1 rounded">/{{ ltrim($page->slug, '/') }}</code>
                                            </div>
                                            @if($page->redirect_from)
                                                <div class="mt-1">
                                                    <small class="text-success fw-semibold"><i class="bi bi-arrow-right-circle-fill"></i> Redirects to: <code>/{{ ltrim($page->redirect_from, '/') }}</code></small>
                                                </div>
                                            @endif
                                        </td>
                                        <td>
                                            @if($page->status)
                                                <span class="page-badge-active"><i class="bi bi-check-circle me-1"></i> Active</span>
                                            @else
                                                <span class="page-badge-inactive"><i class="bi bi-dash-circle me-1"></i> Inactive</span>
                                            @endif
                                        </td>
                                        <td class="text-end">
                                            <div class="btn-group">
                                                {{-- Direct Website Link --}}
                                                <a href="{{ url('/' . ltrim($page->slug, '/')) }}" target="_blank" class="btn btn-sm btn-outline-primary" title="View Live Page on Website">
                                                    <i class="bi bi-box-arrow-up-right me-1"></i> View Page
                                                </a>
                                                {{-- Toggle Active Status --}}
                                                <a href="{{ url('admin/county-pages/toggle-status/' . $page->id) }}" class="btn btn-sm {{ $page->status ? 'btn-outline-warning' : 'btn-outline-success' }}" title="Toggle Status">
                                                    <i class="bi bi-power"></i> {{ $page->status ? 'Deactivate' : 'Activate' }}
                                                </a>
                                                {{-- Edit Button --}}
                                                <a href="{{ url('admin/county-pages/edit/' . $page->id) }}" class="btn btn-sm btn-outline-dark" title="Edit Landing Page">
                                                    <i class="bi bi-pencil-square"></i> Edit
                                                </a>
                                                {{-- Delete Button --}}
                                                <a href="{{ url('admin/county-pages/delete/' . $page->id) }}" class="btn btn-sm btn-outline-danger" onclick="return confirm('Are you sure you want to delete this county landing page?');" title="Delete">
                                                    <i class="bi bi-trash"></i>
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="6" class="text-center py-5 text-muted">
                                            <i class="bi bi-map fs-1 d-block mb-2 text-secondary"></i>
                                            <h5>No County Landing Pages Found</h5>
                                            <p class="mb-3">Create your first county landing page to manage Indiana regional real estate content.</p>
                                            <a href="{{ url('admin/county-pages/create') }}" class="btn btn-warning text-dark font-weight-bold">
                                                <i class="bi bi-plus-lg me-1"></i> Create County Page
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
