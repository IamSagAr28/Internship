<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Staff | Admin Panel | Sell With Gurvinder</title>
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
              <h3 class="mb-0">Staff</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Add Staff</li>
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
                  <h3 class="card-title mt-2">Add Staff</h3>

                </div>
                <div class="card-body table-responsive">
                  <form method="post" action="{{ url('add-staff') }}">
                    @csrf
                    <!-- Top Section -->
                    <!-- Main Contact Section -->
                    <div class="row">

                      <!-- Left Column -->
                      


                        <div class="col-lg-6 col-12 mb-3">
                          <label class="form-label">Name *</label>
                          <input type="text" name="name" class="form-control">
                        </div>

                        <div class="col-lg-6 col-12 mb-3">
                          <label class="form-label">E-mail</label>
                          <input type="email" name="email" class="form-control">
                        </div>

                        <div class="col-lg-6 col-12 mb-3">
                          <label class="form-label">Contact</label>
                          <input type="text" name="contact" class="form-control">
                        </div>

                        <div class="col-lg-6 col-12 mb-3">
                          <label class="form-label">City</label>
                          <input type="text" name="city" class="form-control">
                        </div>

                        <div class="col-12 mb-3">
                          <label class="form-label">Password</label>
                          <input type="password" name="password" class="form-control">
                        </div>
                      </div>

                      <div class="col-lg-12 col-md-3 col-12 mb-3">
                        <input type="hidden" name="usertype" value="Manager" id="" class="form-control">
                        <button type="submit" class="btn btn-primary">Save</button>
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
