<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register User - Admin Panel | Sell With Gurvinder</title>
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
                            <h3 class="mb-0"></h3>
                        </div>
                        <div class="col-sm-6">
                            <ol class="breadcrumb float-sm-end">
                                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                                <li class="breadcrumb-item active" aria-current="page">Register User</li>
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
                                    <h3 class="card-title mt-2">Register User</h3>
                                </div>
                                <div class="card-body table-responsive">

                                    <table class="table table-bordered table-striped table-hover">
                                        <thead align="center">
                                            <td>SR</td>
                                            <td>Name</td>
                                            <td>Email</td>
                                            <td>Contact</td>
                                            <td>City</td>
                                        </thead>
                                        <tbody align="center">
                                            @foreach($data1 as $d)
                                            <tr>
                                                <td>{{ $loop -> iteration }}</td>
                                                <td>{{ $d -> name }}</td>
                                                <td>{{ $d -> email }}</td>
                                                <td>{{ $d -> contact }}</td>
                                                <td>{{ $d -> city }}</td>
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

    @include('admin.footer')
    @include('admin.script')
</body>

</html>
