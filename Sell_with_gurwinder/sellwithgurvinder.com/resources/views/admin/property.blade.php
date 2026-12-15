<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Property - Admin Panel | Sell With Gurvinder</title>
  @include('admin.link')
  <style>
    .card .card-body .card-img-top {
      height: 170px;
      object-fit: cover;
      object-position: center;
    }
    .prop-admin-meta {
      font-size: 12px;
      color: #6c757d;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 6px;
    }
    .existing-img-item {
      position: relative;
      border: 1px solid #dee2e6;
      border-radius: 6px;
      overflow: hidden;
      padding: 4px;
      background: #f8f9fa;
      text-align: center;
    }
    .existing-img-item img {
      width: 100%;
      height: 70px;
      object-fit: cover;
      border-radius: 4px;
    }
  </style>
</head>

<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
  <div class="app-wrapper">
    @include('admin.header')
    <main class="app-main">
      <!--begin::App Content Header-->
      <div class="app-content-header">
        <div class="container-fluid">
          <div class="row">
            <div class="col-sm-6">
              <h3 class="mb-0">Property Listings</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Property</li>
              </ol>
            </div>
          </div>
          <div class="row mt-2">
            <div class="col-12">
              @if(session('success'))
              <div class="alert alert-success alert-dismissible fade show" role="alert">
                {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
              </div>
              @endif
              @if($errors->any())
              <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <ul class="mb-0">
                  @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                  @endforeach
                </ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
              </div>
              @endif
            </div>
          </div>
        </div>
      </div>

      <div class="app-content">
        <div class="container-fluid">
          <div class="row">
            <div class="col-lg-12 connectedSortable">
              <div class="card mb-4">
                <div class="card-header d-flex justify-content-between align-items-center">
                  <h3 class="card-title mb-0">All Properties ({{ count($property) }})</h3>
                  <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addNewsModal">
                    <i class="fas fa-plus me-1"></i> Add Property
                  </button>
                </div>
                <div class="card-body">
                  <div class="row">
                    @foreach($property as $pro)
                    @php
                      $pictures = json_decode($pro->picture, true) ?? [];
                      $firstImage = (isset($pictures[0]) && $pictures[0] != '')
                        ? asset('uploads/properties/' . ltrim($pictures[0], '/'))
                        : asset('assets/lovable/prop1.jpg');
                      $numericPrice = is_numeric($pro->price) ? (float)$pro->price : (float)preg_replace('/[^0-9.]/', '', (string)$pro->price);
                    @endphp
                    <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                      <div class="card h-100 shadow-sm" data-id="{{ $pro->id }}">
                        <img src="{{ $firstImage }}" class="card-img-top" alt="Property Image">
                        <div class="card-body d-flex flex-column">
                          <div class="d-flex justify-content-between align-items-start mb-1">
                            <span class="fw-bold text-success" style="font-size:15px;">
                              {{ $numericPrice > 0 ? '$' . number_format($numericPrice) : 'Contact for Price' }}
                            </span>
                            <span class="badge bg-{{ $pro->status == 'Active' ? 'success' : ($pro->status == 'Pending' ? 'warning text-dark' : ($pro->status == 'Sold' ? 'danger' : 'secondary')) }}">{{ $pro->status }}</span>
                          </div>
                          <h5 class="card-title mb-1" style="font-size:14px; font-weight:600;">{{ $pro->property_name }}</h5>
                          <div class="prop-admin-meta">
                            @if($pro->bedrooms)<span><i class="fas fa-bed"></i> {{ $pro->bedrooms }} bd</span>@endif
                            @if($pro->bathrooms)<span><i class="fas fa-bath"></i> {{ $pro->bathrooms }} ba</span>@endif
                            @if($pro->size && $pro->size !== 'N/A')<span><i class="fas fa-ruler-combined"></i> {{ $pro->size }}</span>@endif
                          </div>
                          <p class="card-text mb-2 text-muted" style="font-size:12px;">
                            <i class="fas fa-tag me-1"></i>{{ $pro->category }}
                            @if($pro->city) · {{ $pro->city }}, {{ $pro->state }}@endif
                          </p>
                          <div class="mt-auto d-flex gap-1">
                            <a href="{{ url('buy/' . $pro->id) }}" target="_blank" class="btn btn-sm btn-outline-secondary" title="View Live Page">
                              <i class="fas fa-eye"></i>
                            </a>
                            <button type="button" class="btn btn-sm btn-outline-primary editPropertyBtn flex-fill"
                              data-property='@json($pro)'
                              data-bs-toggle="modal"
                              data-bs-target="#editPropertyModal">
                              <i class="fas fa-edit me-1"></i>Edit
                            </button>
                            <a href="{{ url('property/delete/' . $pro->id) }}"
                               class="btn btn-sm btn-outline-danger"
                               onclick="return confirm('Delete this property?')" title="Delete">
                              <i class="fas fa-trash"></i>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    @endforeach
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    @include('admin.footer')
  </div>
  @include('admin.script')

  @php
    $categories = ['Residential', 'Farm and Ranch', 'Industrial', 'Manufactured Home', 'Multiunit', 'Co-Op', 'Condominium', 'Unlisted', 'Commercial', 'Other', 'Vacant Land'];
    $statuses = ['Active', 'Pending', 'Sold', 'Prospect', 'Inactive', 'Fell Through'];
  @endphp

  <!-- ==================== ADD PROPERTY MODAL ==================== -->
  <div class="modal fade" id="addNewsModal" tabindex="-1" aria-labelledby="addNewsModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-scrollable">
      <div class="modal-content">
        <form id="addNewsForm" method="post" action="{{ url('propertyform') }}" enctype="multipart/form-data">
          @csrf
          <div class="modal-header">
            <h5 class="modal-title" id="addNewsModalLabel"><i class="fas fa-home me-2 text-primary"></i>Add New Property Listing</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div class="modal-body">
            <ul class="nav nav-tabs mb-3" id="addPropTabs" role="tablist">
              <li class="nav-item" role="presentation">
                <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#addTabBasic" type="button" role="tab">1. Basic &amp; Address</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#addTabSpecs" type="button" role="tab">2. Specs &amp; Financials</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#addTabFeatures" type="button" role="tab">3. Features &amp; Photos</button>
              </li>
            </ul>

            <div class="tab-content">
              <!-- TAB 1: BASIC & ADDRESS -->
              <div class="tab-pane fade show active" id="addTabBasic" role="tabpanel">
                <div class="row g-3">
                  <div class="col-md-8">
                    <label class="form-label">Property Name / Headline <span class="text-danger">*</span></label>
                    <input type="text" name="property_name" class="form-control" placeholder="e.g., 9905 Alexia Dr, Indianapolis" required>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Listing Price ($)</label>
                    <input type="text" name="price" class="form-control" placeholder="e.g., 349900">
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Category <span class="text-danger">*</span></label>
                    <select name="category" class="form-select" required>
                      @foreach($categories as $cat)
                        <option value="{{ $cat }}">{{ $cat }}</option>
                      @endforeach
                    </select>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">Status</label>
                    <select name="status" class="form-select">
                      @foreach($statuses as $st)
                        <option value="{{ $st }}" {{ $st == 'Active' ? 'selected' : '' }}>{{ $st }}</option>
                      @endforeach
                    </select>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">MLS ID</label>
                    <input type="text" name="mls_id" class="form-control" placeholder="e.g., 22130924">
                  </div>

                  <div class="col-12"><hr class="my-1"><small class="text-muted fw-bold">PROPERTY ADDRESS</small></div>

                  <div class="col-md-8">
                    <label class="form-label">Street Address</label>
                    <input type="text" name="street_address" class="form-control" placeholder="e.g., 9905 Alexia Dr">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Unit / Apt #</label>
                    <input type="text" name="apartment_no" class="form-control" placeholder="Optional">
                  </div>
                  <div class="col-md-5">
                    <label class="form-label">City</label>
                    <input type="text" name="city" class="form-control" placeholder="e.g., Indianapolis">
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">State</label>
                    <input type="text" name="state" class="form-control" value="IN" placeholder="IN">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Zip Code</label>
                    <input type="text" name="zip_code" class="form-control" placeholder="e.g., 46236">
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Neighborhood / Subdivision</label>
                    <input type="text" name="neighborhood" class="form-control" placeholder="e.g., Watson Farms, Lawrence">
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Days on Market</label>
                    <input type="text" name="days_on_market" class="form-control" placeholder="e.g., 5 days">
                  </div>
                </div>
              </div>

              <!-- TAB 2: SPECS & FINANCIALS -->
              <div class="tab-pane fade" id="addTabSpecs" role="tabpanel">
                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="form-label">Bedrooms</label>
                    <input type="text" name="bedrooms" class="form-control" placeholder="e.g., 4">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Bathrooms</label>
                    <input type="text" name="bathrooms" class="form-control" placeholder="e.g., 2.5 or 3">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Living Area (Sq Ft / Size)</label>
                    <input type="text" name="size" class="form-control" placeholder="e.g., 1,952 sq ft">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Lot Size</label>
                    <input type="text" name="lot_size" class="form-control" placeholder="e.g., 0.35 Acres">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Year Built</label>
                    <input type="text" name="year_built" class="form-control" placeholder="e.g., 1997">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Est. Property Tax ($/yr)</label>
                    <input type="text" name="property_tax" class="form-control" placeholder="e.g., 3200">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">HOA Fee ($/mo)</label>
                    <input type="text" name="hoa_fee" class="form-control" placeholder="e.g., 45 or 0">
                  </div>
                  <div class="col-md-8">
                    <label class="form-label">Virtual Tour / Video URL</label>
                    <input type="url" name="virtual_tour_url" class="form-control" placeholder="https://...">
                  </div>
                </div>
              </div>

              <!-- TAB 3: FEATURES & PHOTOS -->
              <div class="tab-pane fade" id="addTabFeatures" role="tabpanel">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label">Overview / Property Description</label>
                    <textarea class="form-control" name="description" rows="3" placeholder="Describe the home's layout, upgrades, and appeal..."></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">What's Special / Highlights <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea class="form-control" name="highlights" rows="3" placeholder="Fireplace accent wall, Vaulted ceilings, Newly built back deck, Updated kitchen"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Interior Features <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea class="form-control" name="interior_features" rows="3" placeholder="Vinyl plank flooring, Tile flooring, Walk-in closets, Open floor plan"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Exterior &amp; Lot Features <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea class="form-control" name="exterior_features" rows="3" placeholder="Back deck, Generous backyard, 2-car attached garage"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Nearby Schools &amp; Location Info <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea class="form-control" name="schools_info" rows="3" placeholder="Sunnyside Elementary, Fall Creek Valley Middle School, Lawrence North High School, Near Fall Creek Trail"></textarea>
                  </div>
                  <div class="col-12">
                    <label class="form-label">Property Photos <small class="text-muted">(select multiple images)</small></label>
                    <input type="file" name="picture[]" class="form-control" accept="image/*" multiple>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="submit" class="btn btn-primary"><i class="fas fa-save me-1"></i> Publish Property</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- ==================== EDIT PROPERTY MODAL ==================== -->
  <div class="modal fade" id="editPropertyModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-scrollable">
      <div class="modal-content">
        <form id="editPropertyForm" method="post" action="{{ url('property/update') }}" enctype="multipart/form-data">
          @csrf
          <input type="hidden" name="id" id="edit_property_id">
          <div class="modal-header">
            <h5 class="modal-title"><i class="fas fa-edit me-2 text-primary"></i>Edit Property Details</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <ul class="nav nav-tabs mb-3" id="editPropTabs" role="tablist">
              <li class="nav-item" role="presentation">
                <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#editTabBasic" type="button" role="tab">1. Basic &amp; Address</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#editTabSpecs" type="button" role="tab">2. Specs &amp; Financials</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#editTabFeatures" type="button" role="tab">3. Features &amp; Photos</button>
              </li>
            </ul>

            <div class="tab-content">
              <!-- TAB 1 -->
              <div class="tab-pane fade show active" id="editTabBasic" role="tabpanel">
                <div class="row g-3">
                  <div class="col-md-8">
                    <label class="form-label">Property Name / Headline <span class="text-danger">*</span></label>
                    <input type="text" name="property_name" id="edit_property_name" class="form-control" required>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Listing Price ($)</label>
                    <input type="text" name="price" id="edit_price" class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Category</label>
                    <select name="category" id="edit_category" class="form-select">
                      @foreach($categories as $cat)
                        <option value="{{ $cat }}">{{ $cat }}</option>
                      @endforeach
                    </select>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">Status</label>
                    <select name="status" id="edit_status" class="form-select">
                      @foreach($statuses as $st)
                        <option value="{{ $st }}">{{ $st }}</option>
                      @endforeach
                    </select>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">MLS ID</label>
                    <input type="text" name="mls_id" id="edit_mls_id" class="form-control">
                  </div>
                  <div class="col-md-8">
                    <label class="form-label">Street Address</label>
                    <input type="text" name="street_address" id="edit_street_address" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Unit / Apt #</label>
                    <input type="text" name="apartment_no" id="edit_apartment_no" class="form-control">
                  </div>
                  <div class="col-md-5">
                    <label class="form-label">City</label>
                    <input type="text" name="city" id="edit_city" class="form-control">
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">State</label>
                    <input type="text" name="state" id="edit_state" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Zip Code</label>
                    <input type="text" name="zip_code" id="edit_zip" class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Neighborhood / Subdivision</label>
                    <input type="text" name="neighborhood" id="edit_neighborhood" class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Days on Market</label>
                    <input type="text" name="days_on_market" id="edit_days_on_market" class="form-control">
                  </div>
                </div>
              </div>

              <!-- TAB 2 -->
              <div class="tab-pane fade" id="editTabSpecs" role="tabpanel">
                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="form-label">Bedrooms</label>
                    <input type="text" name="bedrooms" id="edit_bedrooms" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Bathrooms</label>
                    <input type="text" name="bathrooms" id="edit_bathrooms" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Living Area (Sq Ft / Size)</label>
                    <input type="text" name="size" id="edit_size" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Lot Size</label>
                    <input type="text" name="lot_size" id="edit_lot_size" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Year Built</label>
                    <input type="text" name="year_built" id="edit_year_built" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Est. Property Tax ($/yr)</label>
                    <input type="text" name="property_tax" id="edit_property_tax" class="form-control">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">HOA Fee ($/mo)</label>
                    <input type="text" name="hoa_fee" id="edit_hoa_fee" class="form-control">
                  </div>
                  <div class="col-md-8">
                    <label class="form-label">Virtual Tour / Video URL</label>
                    <input type="url" name="virtual_tour_url" id="edit_virtual_tour_url" class="form-control">
                  </div>
                </div>
              </div>

              <!-- TAB 3 -->
              <div class="tab-pane fade" id="editTabFeatures" role="tabpanel">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label">Overview / Property Description</label>
                    <textarea name="description" id="edit_description" class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">What's Special / Highlights <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea name="highlights" id="edit_highlights" class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Interior Features <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea name="interior_features" id="edit_interior_features" class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Exterior &amp; Lot Features <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea name="exterior_features" id="edit_exterior_features" class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Nearby Schools &amp; Location Info <small class="text-muted">(comma or newline separated)</small></label>
                    <textarea name="schools_info" id="edit_schools_info" class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-12" id="editExistingImagesWrap" style="display:none;">
                    <label class="form-label">Current Photos <small class="text-danger">(check any photo to remove it)</small></label>
                    <div class="row g-2" id="editExistingImagesGrid"></div>
                  </div>
                  <div class="col-12">
                    <label class="form-label">Add More Photos</label>
                    <input type="file" name="picture[]" class="form-control" accept="image/*" multiple>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="submit" class="btn btn-primary"><i class="fas fa-save me-1"></i> Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <script>
    $(document).ready(function() {
      const uploadBase = "{{ asset('uploads/properties') }}/";

      $(document).on('click', '.editPropertyBtn', function() {
        const pro = $(this).data('property');
        if (!pro) return;

        $('#edit_property_id').val(pro.id || '');
        $('#edit_property_name').val(pro.property_name || pro.title || '');
        $('#edit_price').val(pro.price || '');
        $('#edit_category').val(pro.category || 'Residential');
        $('#edit_status').val(pro.status || 'Active');
        $('#edit_mls_id').val(pro.mls_id || '');
        $('#edit_street_address').val(pro.street_address || '');
        $('#edit_apartment_no').val(pro.apartment_no || '');
        $('#edit_city').val(pro.city || '');
        $('#edit_state').val(pro.state || '');
        $('#edit_zip').val(pro.zip || '');
        $('#edit_neighborhood').val(pro.neighborhood || '');
        $('#edit_days_on_market').val(pro.days_on_market || '');

        $('#edit_bedrooms').val(pro.bedrooms || '');
        $('#edit_bathrooms').val(pro.bathrooms || '');
        $('#edit_size').val(pro.size || '');
        $('#edit_lot_size').val(pro.lot_size || '');
        $('#edit_year_built').val(pro.year_built || '');
        $('#edit_property_tax').val(pro.property_tax || '');
        $('#edit_hoa_fee').val(pro.hoa_fee || '');
        $('#edit_virtual_tour_url').val(pro.virtual_tour_url || '');

        $('#edit_description').val(pro.description || pro.discription || '');
        $('#edit_highlights').val(pro.highlights || '');
        $('#edit_interior_features').val(pro.interior_features || '');
        $('#edit_exterior_features').val(pro.exterior_features || '');
        $('#edit_schools_info').val(pro.schools_info || '');

        // Render existing images with remove checkboxes
        const grid = $('#editExistingImagesGrid');
        grid.empty();
        let pics = [];
        try {
          pics = pro.picture ? JSON.parse(pro.picture) : [];
        } catch (e) {
          pics = [];
        }
        if (Array.isArray(pics) && pics.length > 0) {
          $('#editExistingImagesWrap').show();
          pics.forEach(function(pic) {
            const cleanPic = pic.replace(/^\/+/, '');
            grid.append(`
              <div class="col-4 col-md-2">
                <div class="existing-img-item">
                  <img src="${uploadBase}${cleanPic}" alt="Photo">
                  <div class="form-check mt-1 d-flex justify-content-center align-items-center gap-1">
                    <input class="form-check-input" type="checkbox" name="remove_pictures[]" value="${cleanPic}" id="rem_${cleanPic.replace(/[^a-zA-Z0-9]/g, '')}">
                    <label class="form-check-label text-danger" style="font-size:11px;" for="rem_${cleanPic.replace(/[^a-zA-Z0-9]/g, '')}">Remove</label>
                  </div>
                </div>
              </div>
            `);
          });
        } else {
          $('#editExistingImagesWrap').hide();
        }

        $('#editPropertyForm').attr('action', '{{ url("property/update") }}/' + pro.id);
      });
    });
  </script>
</body>

</html>
