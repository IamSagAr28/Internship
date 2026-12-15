<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Customer | manager Panel | Sell With Gurvinder</title>
  @include('manager.link')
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
              <h3 class="mb-0">Customer</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('manager') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Customer</li>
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
                  <h3 class="card-title mt-2">Customer</h3>
                  <a href="{{ url('add-customer') }}"  class="btn btn-primary float-end">Add Customer</a>

                </div>
                <div class="card-body table-responsive">
                  <table class="table table-bordered table-striped table-hover">
                    <thead align="center">
                      <th>Sr</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Business Phone</th>
                      
                      <th>Category</th>
                      <th>Transaction Role</th>
                      <th>Role</th>
                      <th>Action</th>
                    </thead>
                    <tbody align="center">
                      @foreach($customer as $data )
                      <tr>
                        <td>{{ $loop->iteration }}</td>
                        <td>{{ $data->name }}</td>
                        <td>{{ $data->email }}</td>
                        <td>{{ $data->business_phone }}</td>
                        
                        <td>{{ $data->category }}</td>
                        <td>{{ $data->transaction_role }}</td>
                        <td>{{ $data->role }}</td>
                        <td>
                          <a href="{{ url('customer-information') }}/{{$data->id}}" class="text-success" title="View Full Details"><i class="fas fa-eye"></i></a>
                          <a href="{{ url('edit-customer-information') }}/{{$data->id}}" class="text-primary" title="Edit Details"> <i class="fas fa-edit"></i></a>
                          <a href="{{ url('delete-customer') }}/{{ $data->id }}" class="text-danger" title="Delete Record"> <i class="fas fa-trash"></i></a>
                        </td>
                      </tr>
                      @endforeach
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    

    </main>
  </div>

  @include('manager.footer')
  @include('manager.script')
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" integrity="sha512-v2CJ7UaYy4JwqLDIrZUI/4hqeoQieOmAZNXBeQyjo21dadnwR+8ZaIJVT8EE2iyI61OV8e6M8PP2/4hpQINQ/g==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
  <script>
    $(document).ready(function() {
      $('.btn-view').on('click', function() {
        const row = $(this).closest('tr');

        $('#modalName').text(row.data('name'));
        $('#modalEmail').text(row.data('email'));
        $('#modalContact').text(row.data('contact'));
        $('#modalCourse').text(row.data('course') || 'N/A');
        $('#modalBatch').text(row.data('batch') || 'N/A');
        $('#modalCampus').text(row.data('campus') || 'N/A');

        const picture = '../' + row.data('picture');
        $('#modalPhoto').attr('src', picture);

        const modal = new bootstrap.Modal(document.getElementById('alumniModal'));
        modal.show();
      });
    });
  </script>

</body>

</html>
