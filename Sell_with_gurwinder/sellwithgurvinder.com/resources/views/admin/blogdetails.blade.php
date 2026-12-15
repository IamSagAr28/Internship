<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Details - Admin Panel | Sell With Gurvinder</title>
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
                                    <h3 class="card-title mt-2">Detailed Blog</h3>
                                </div>
                                <div class="card-body">
                                    @foreach($blogdata as $blogs)
                                    <img src="{{ asset('uploads/' . $blogs->coverimage) }}" class="d-block w-100" height="350px" alt="">
                                    <div class="container">
                                    <h3 class="mt-5">{{ $blogs -> blogtitle }}</h3>
                                    <p>{!! $blogs -> blogdiscription !!}</p>
                                    </div>
                                    @endforeach
                                    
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
