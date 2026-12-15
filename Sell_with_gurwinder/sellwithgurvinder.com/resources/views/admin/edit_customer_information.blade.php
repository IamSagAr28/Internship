<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Customer | Admin Panel | Sell With Gurvinder</title>
  @include('admin.link')
</head>

<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
  <div class="app-wrapper">
    @include('admin.header')
    <main class="app-main">
      <!--begin::App Content Header-->
      <div class="app-content-header">
        <!--begin::Container-->
        <div class="container-fluid">
          <!--begin::Row-->
          <div class="row">
            <div class="col-sm-6">
              <h3 class="mb-0">Edit Customer Information</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Edit Customer Information</li>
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
                  <h3 class="card-title mt-2">Edit Customer Information</h3>
            
                </div>
                <div class="card-body table-responsive">
                  <form method="post" action="{{ url('edit-customer-information') }}/{{ $customerdata->id }}">
                    @csrf
                      <!-- Top Section -->
                      <div class="row mb-3">
                        <div class="col-md-6">
                          <label class="form-label">Category</label>
                          <input type="text" value="{{ $customerdata->category }}" readonly name="category" class="form-control">
                        </div>

                        <div class="col-md-6">
                          <label class="form-label">Transaction Role</label>
                          <input type="text" name="transaction_role" value="{{ $customerdata->transaction_role }}" readonly id="" class="form-control">
                        </div>
                      </div>

                      <hr>

                      <!-- Main Contact Section -->
                      <div class="row">

                        <!-- Left Column -->
                        <div class="col-md-6">

                          <div class="mb-3">
                            <label class="form-label">Role *</label>
                            <input type="text" name="role" class="form-control" readonly value="{{ $customerdata->role }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Name *</label>
                            <input type="text" name="name" class="form-control" value="{{ $customerdata->name }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">E-mail</label>
                            <input type="email" name="email" class="form-control" value="{{ $customerdata->email }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Home Phone</label>
                            <input type="text" name="home_phone" class="form-control" value="{{ $customerdata->home_phone }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Business Phone</label>
                            <input type="text" name="business_phone" class="form-control" value="{{ $customerdata->business_phone }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Cell Phone</label>
                            <input type="text" name="cell_phone" class="form-control" value="{{ $customerdata->cell_phone }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Business Fax</label>
                            <input type="text" name="business_fax" class="form-control" value="{{ $customerdata->business_fax }}">
                          </div>

                        </div>

                        <!-- Right Column -->
                        <div class="col-md-6">

                          <div class="mb-3">
                            <label class="form-label">Street Address</label>
                            <input type="text" name="street_address" class="form-control" value="{{ $customerdata->street_address }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">City</label>
                            <input type="text" name="city" class="form-control" value="{{ $customerdata->city }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">State</label>
                            <input type="text" name="state" class="form-control" value="{{ $customerdata->state }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">County</label>
                            <input type="text" name="county" class="form-control" value="{{ $customerdata->county }}">
                          </div>

                          <div class="mb-3">
                            <label class="form-label">Zip Code</label>
                            <input type="text" name="zip_code" class="form-control" value="{{ $customerdata->zip_code }}">
                          </div>

                        </div>
                      </div>

                      <hr>

                      <!-- Signing Representative Section -->
                      <h6>Signing Representative</h6>
                      <p class="text-muted small">
                        (Used for an individual representing and signing on behalf of an entity e.g. trust)
                      </p>

                      <div class="row">
                        <div class="col-md-4 mb-3">
                          <label class="form-label">First Name</label>
                          <input type="text" name="rep_first_name" class="form-control" value="{{ $customerdata->rep_first_name }}">
                        </div>

                        <div class="col-md-4 mb-3">
                          <label class="form-label">Middle Name</label>
                          <input type="text" name="rep_middle_name" class="form-control" value="{{ $customerdata->rep_middle_name }}">
                        </div>

                        <div class="col-md-4 mb-3">
                          <label class="form-label">Last Name</label>
                          <input type="text" name="rep_last_name" class="form-control" value="{{ $customerdata->rep_last_name }}">
                        </div>

                        <div class="col-md-6 mb-3">
                          <label class="form-label">E-mail</label>
                          <input type="email" name="rep_email" class="form-control" value="{{ $customerdata->rep_email }}">
                        </div>

                        <div class="col-md-6 mb-3">
                          <label class="form-label">Cell Phone</label>
                          <input type="text" name="rep_cell_phone" class="form-control" value="{{ $customerdata->rep_cell_phone }}">
                        </div>

                        <div class="col-md-6 mb-3">
                          <label class="form-label">Iwid</label>
                          <input type="text" name="iwid" class="form-control" value="{{ $customerdata->iwid }}">
                        </div>
                        <div class="col-lg-12.md-3.mb-3">
                          
                      <button type="submit" class="btn btn-primary">Update</button>
                        </div>
                      </div>

                    </div>
             
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </main>
  </div>

  @include('admin.footer')
  @include('admin.script')
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" integrity="sha512-v2CJ7UaYy4JwqLDIrZUI/4hqeoQieOmAZNXBeQyjo21dadnwR+8ZaIJVT8EE2iyI61OV8e6M8PP2/4hpQINQ/g==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>


</body>

</html>
