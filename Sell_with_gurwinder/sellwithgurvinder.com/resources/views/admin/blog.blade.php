<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog - Admin Panel | Sell With Gurvinder </title>
  @include('admin.link')
  <style>
    #editor {
      max-width: 800px;
      margin: 0 auto;
    }
    .cke_notification_warning{
      display: none;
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
              <h3 class="mb-0">Create Blog</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('admin') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Blog</li>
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
                  <h3 class="card-title mt-2">Create Blog</h3>


                </div>
                <div class="card-body">
                  <form id="blogForm" action="{{ url('blogform') }}" enctype="multipart/form-data" method="post" class="formgroup">
                    @csrf

                    <div class="row">
                      <div class="col-md-4">
                        <div class="mb-3">
                          <input type="text" required name="blogtitle" placeholder="Blog Title" id="" class="form-control">
                        </div>
                      </div>

                      <div class="col-md-4">
                        <div class="mb-3">
                          <select name="blogstatus" required id="" class="form-control">
                            <option value="">Blog Status</option>
                            <option value="draftpost">Draft Post</option>
                            <option value="livepost">Live Post</option>
                          </select>
                        </div>
                      </div>
                      <div class="col-md-4">
                        <div class="mb-3">
                          <input type="file" required name="coverimage" id="" class="form-control">
                        </div>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-md-4">
                        <div class="mb-3">
                          <input type="text" required name="metatitle" placeholder="Meta Title" id="" class="form-control">
                        </div>
                      </div>
                      <div class="col-md-4">
                        <div class="mb-3">
                          <input type="text" required name="metadiscription" placeholder="Meta Discription" id="" class="form-control">
                        </div>
                      </div>
                      <div class="col-md-4">
                        <div class="mb-3">
                          <input type="text" required name="url" placeholder="URL" id="" class="form-control">
                        </div>
                      </div>
                    </div>



                    <hr>

                    <div id="blog-data">
                      <textarea id="editor1" rows="10" cols="80" name="blogdiscription" class="form-control"></textarea>

                    </div>

                    <button type="submit" class="btn btn-success mt-3">Submit</button>
                    <p class="text-success">
                      @if(session('success'))
                      {{ session('success') }}
                      @endif
                    </p>
                  </form>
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

  <script>
    CKEDITOR.replace('editor1', {
      extraPlugins: 'colorbutton,colordialog,justify,font,print,exportpdf',
      toolbar: [{
          name: 'document',
          items: ['Source', '-', 'NewPage', 'Preview', 'Print', 'ExportPdf']
        },
        {
          name: 'clipboard',
          items: ['Undo', 'Redo']
        },
        {
          name: 'editing',
          items: ['Find', 'Replace', '-', 'SelectAll', '-', 'Scayt']
        },
        {
          name: 'styles',
          items: ['Styles', 'Format', 'Font', 'FontSize']
        },
        {
          name: 'basicstyles',
          items: ['Bold', 'Italic', 'Underline', 'Strike', 'Subscript', 'Superscript', '-', 'RemoveFormat']
        },
        {
          name: 'colors',
          items: ['TextColor', 'BGColor']
        },
        {
          name: 'paragraph',
          items: ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent', '-', 'Blockquote', 'CreateDiv',
            '-', 'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', '-', 'BidiLtr', 'BidiRtl'
          ]
        },
        {
          name: 'links',
          items: ['Link', 'Unlink', 'Anchor']
        },
        {
          name: 'insert',
          items: ['Image', 'Table', 'HorizontalRule', 'SpecialChar', 'Iframe']
        },
        {
          name: 'tools',
          items: ['Maximize', 'ShowBlocks']
        },
      ],
      height: 300
    });
    
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
      blogForm.addEventListener('submit', function() {
        if (typeof CKEDITOR !== 'undefined' && CKEDITOR.instances.editor1) {
          CKEDITOR.instances.editor1.updateElement();
        }
      });
    }
  </script>


</body>

</html>
