<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>View Blog - Admin Panel | Sell With Gurvinder</title>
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
              <h3 class="mb-0">Blogs</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Blogs</li>
              </ol>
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
                  <h3 class="card-title mt-2">View Blog</h3>

                </div>
                <div class="card-body">
                  <div class="row">
                    @foreach($blog as $data)
                    <div class="col-12">
                      <!-- <img src="{{ asset('storage/app/public/' . $data->coverimage) }}" class="d-block w-100" height="350px" alt=""> -->
                      <!-- <h3>{{ $data -> blogtitle }}</h3> -->
                      <!-- <p>{!! $data -> blogdiscription !!}</p> -->
                      <a href="{{ url('blogdetails') }}/{{ $data->id }}" class=""><h3>{{ $data -> blogtitle }}</h3></a>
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
</body>

</html>
