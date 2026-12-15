<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Change Password - Admin Panel | Sell With Gurvinder</title>
    @include("admin.link")
</head>

<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
    <div class="app-wrapper">
        @include("admin.header")
        <main class="app-main">
            <!--begin::App Content Header-->
            <div class="app-content-header">
                <!--begin::Container-->
                <div class="container-fluid">
                    <!--begin::Row-->
                    <div class="row">
                        <div class="col-sm-6">
                            <h3 class="mb-0">Change Password</h3>
                        </div>
                        <div class="col-sm-6">
                            <ol class="breadcrumb float-sm-end">
                                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                                <li class="breadcrumb-item active" aria-current="page">Change Password</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
            <div class="app-content">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-12">
                            <div class="card">
                                <div class="card-header">
                                    <h5 class="card-title">Change Password</h5>
                                </div>
                                <div class="card-body">
                                    <form method="post" action="{{ url('changepasswordform') }}" class="form">
                                        @csrf
                                        <div class="form-group mb-3">
                                            <label for="">Current Password</label>
                                            <input type="password" name="current_password" class="form-control" required placeholder="Enter Current Password">
                                        </div>
                                        <div class="form-group mb-3">
                                            <label for="">New Password</label>
                                            <input type="password" name="new_password" class="form-control" required placeholder="Enter New Password">
                                            <p class="text-danger"></p>
                                        </div>
                                        <div class="form-group mb-3">
                                            <label for="">Confirm Password</label>
                                            <input type="password" name="confirm_password" class="form-control" required placeholder="Confirm New Password">
                                            <p class="text-danger"></p>
                                        </div>

                                        <div class="form-group mb-3">
                                            <input type="hidden" name="email" value="{{ $data -> email }}" id="">
                                            <button type="submit" name="sub" class="btn btn-primary">Change Password</button>
                                            <p class="text-success">
                                                @if(session('success'))
                                                {{ session('success') }}
                                                @endif
                                            </p>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        @include("admin.footer")
    </div>
    @include("admin.script")
</body>

</html>

</body>

</html>
