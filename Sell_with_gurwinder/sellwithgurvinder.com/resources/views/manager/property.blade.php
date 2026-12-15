<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Property - manager Panel | Sell With Gurvinder</title>
  @include('manager.link')
  <style>
    .card .card-body .card-img-top {
      height: 160px;
      object-fit: cover;
      object-position: top;
    }
  </style>
</head>

<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
  <div class="app-wrapper">
    @include('manager.header')
    <main class="app-main">
      <!--begin::App Content Header-->
      <div class="app-content-header">
        <!--begin::Container-->
        <div class="container-fluid">
          <!--begin::Row-->
          <div class="row">
            <div class="col-sm-6">
              <h3 class="mb-0">Property</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('manager') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Property</li>
              </ol>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              @if(session('success'))
              <div class="alert alert-success alert-dismissible fade show" role="alert">
                {{ session('success') }}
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
              <div class="card mb-4 ">
                <div class="card-header">
                  <h3 class="card-title mt-2">Property</h3>
                  <div class="d-flex justify-content-end align-items-center">
                    <a href="#" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addNewsModal"> Add </a>
                  </div>

                </div>
                <div class="card-body">
                  <div class="row">
                    @foreach($property as $pro)
                    @php
                    
                    $pictures = json_decode($pro->picture, true);

                    $firstImage = (isset($pictures[0]) && $pictures[0] != '')
                    ? asset('uploads/properties/' . ltrim($pictures[0], '/'))
                    : asset('assets/lovable/prop1.jpg');
                    @endphp
                    <div class="col-6 col-md-3">
                      <div class="card" style="width: 18rem;">
                        <img src="{{ $firstImage }}" class="card-img-top" alt="Property Image">
                        <div class="card-body">
                          <h5 class="card-title">Property Name: {{ $pro->property_name }}</h5><br>
                          <p class="card-text">Type: {{ $pro->category }}</p>
                          <p class="card-text">Status: {{ $pro->status }}</p>
                          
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
    @include('manager.footer')
  </div>
  @include('manager.script')
  <div class="modal fade" id="addNewsModal" tabindex="-1" aria-labelledby="addNewsModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-scrollable">
      <div class="modal-content">
        <form id="addNewsForm" method="post" action="{{ url('manager/propertyform') }}" enctype="multipart/form-data">
          @csrf
          <div class="modal-header">
            <h5 class="modal-title" id="addNewsModalLabel">Add Property</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div class="modal-body">
            <div class="row g-3">
              <div class="col-md-8">
                <label class="form-label">Name / Headline <span class="text-danger">*</span></label>
                <input type="text" name="property_name" class="form-control" placeholder="Enter Name or Property Address" required>
              </div>
              <div class="col-md-4">
                <label class="form-label">Price ($)</label>
                <input type="text" name="price" class="form-control" placeholder="e.g., 349900">
              </div>
              <div class="col-md-6">
                <label class="form-label">Category <span class="text-danger">*</span></label>
                <select name="category" class="form-select" required>
                  @foreach(['Residential', 'Farm and Ranch', 'Industrial', 'Manufactured Home', 'Multiunit', 'Co-Op', 'Condominium', 'Unlisted', 'Commercial', 'Other', 'Vacant Land'] as $cat)
                    <option value="{{ $cat }}">{{ $cat }}</option>
                  @endforeach
                </select>
              </div>
              <div class="col-md-3">
                <label class="form-label">Status</label>
                <select name="status" class="form-select">
                  @foreach(['Active', 'Pending', 'Sold', 'Prospect', 'Inactive', 'Fell Through'] as $status)
                    <option value="{{ $status }}" {{ $status == 'Active' ? 'selected' : '' }}>{{ $status }}</option>
                  @endforeach
                </select>
              </div>
              <div class="col-md-3">
                <label class="form-label">MLS ID</label>
                <input type="text" name="mls_id" class="form-control" placeholder="MLS #">
              </div>

              <div class="col-md-8">
                <input type="text" name="street_address" class="form-control" placeholder="Street Address">
              </div>
              <div class="col-md-4">
                <input type="text" name="apartment_no" class="form-control" placeholder="Unit/Apartment Number">
              </div>
              <div class="col-md-5">
                <input type="text" name="city" class="form-control" placeholder="City">
              </div>
              <div class="col-md-3">
                <input type="text" name="state" class="form-control" placeholder="State" value="IN">
              </div>
              <div class="col-md-4">
                <input type="text" name="zip_code" class="form-control" placeholder="Zip Code">
              </div>

              <div class="col-md-3">
                <label class="form-label">Bedrooms</label>
                <input type="text" name="bedrooms" class="form-control" placeholder="e.g., 4">
              </div>
              <div class="col-md-3">
                <label class="form-label">Bathrooms</label>
                <input type="text" name="bathrooms" class="form-control" placeholder="e.g., 2.5">
              </div>
              <div class="col-md-3">
                <label class="form-label">Sq Ft / Size</label>
                <input type="text" name="size" class="form-control" placeholder="e.g., 1,952 sq ft">
              </div>
              <div class="col-md-3">
                <label class="form-label">Lot Size</label>
                <input type="text" name="lot_size" class="form-control" placeholder="e.g., 0.35 Acres">
              </div>
              <div class="col-md-4">
                <label class="form-label">Year Built</label>
                <input type="text" name="year_built" class="form-control" placeholder="e.g., 1997">
              </div>
              <div class="col-md-4">
                <label class="form-label">Neighborhood</label>
                <input type="text" name="neighborhood" class="form-control" placeholder="e.g., Watson Farms">
              </div>
              <div class="col-md-4">
                <label class="form-label">HOA Fee ($/mo)</label>
                <input type="text" name="hoa_fee" class="form-control" placeholder="0">
              </div>

              <div class="col-12">
                <label class="form-label">Overview / Description</label>
                <textarea class="form-control" name="description" rows="3" placeholder="Property overview & details"></textarea>
              </div>
              <div class="col-md-6">
                <label class="form-label">Highlights</label>
                <textarea class="form-control" name="highlights" rows="2" placeholder="Comma or newline separated"></textarea>
              </div>
              <div class="col-md-6">
                <label class="form-label">Interior Features</label>
                <textarea class="form-control" name="interior_features" rows="2" placeholder="Comma or newline separated"></textarea>
              </div>
              <div class="col-md-6">
                <label class="form-label">Exterior Features</label>
                <textarea class="form-control" name="exterior_features" rows="2" placeholder="Comma or newline separated"></textarea>
              </div>
              <div class="col-md-6">
                <label class="form-label">Schools &amp; Location Info</label>
                <textarea class="form-control" name="schools_info" rows="2" placeholder="Comma or newline separated"></textarea>
              </div>
              <div class="col-12">
                <label class="form-label">Property Photos</label>
                <input type="file" name="picture[]" id="picture" class="form-control" accept="image/*" multiple>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="submit" class="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</body>

</html>
