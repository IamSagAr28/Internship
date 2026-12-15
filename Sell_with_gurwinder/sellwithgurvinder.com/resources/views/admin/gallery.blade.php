<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gallery - Admin Panel | Sell With Gurvinder</title>
    @include('admin.link')
    <style>
        .gallery-card img{
            height: 200px;
            width: 100%;
            display: block;
        }
    </style>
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
                            <h3 class="mb-0">Gallery</h3>
                        </div>
                        <div class="col-sm-6">
                            <ol class="breadcrumb float-sm-end">
                                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                                <li class="breadcrumb-item active" aria-current="page">Gallery</li>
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
                                    <h3 class="card-title mt-2">Gallery</h3>
                                </div>
                                <div class="card-body">
                                    <form action="{{ url('galleryform') }}" enctype="multipart/form-data" method="post">
                                        @csrf
                                        <div class="m-3">
                                            <input type="text" name="name" placeholder="Enter Name" class="form-control" id="">
                                        </div>
                                        <div class="m-3">
                                            <input type="file" name="pic" class="form-control" id="">
                                        </div>
                                        <div class="m-3">
                                            <button class="btn btn-primary">Upload</button>
                                            <p class="text-success">
                                                @if(session('success'))
                                                {{ session('success') }}
                                                @endif
                                            </p>
                                        </div>
                                    </form>

                                    <hr>

                                    <div class="row">
                                        @foreach($gallery as $gallery)
                                        <div class="col-md-3 mb-3">
                                            <div class="gallery-card card">
                                                <img src="{{ asset('uploads/' . $gallery->pic)  }}" class="" alt="">
                                                <div class="card-body">
                                                    <h5 class="card-title">{{ $gallery -> name }}</h5>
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
</body>

</html>
