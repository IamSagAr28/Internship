<nav class="app-header navbar navbar-expand bg-body">
  <!--begin::Container-->
  <div class="container-fluid">
    <!--begin::Start Navbar Links-->
    <ul class="navbar-nav">
      <li class="nav-item">
        <a class="nav-link" data-lte-toggle="sidebar" href="#" role="button">
          <i class="bi bi-list"></i>
        </a>
      </li>
    </ul>
    <ul class="navbar-nav ms-auto">
      <li class="nav-item dropdown user-menu">
        <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">
          <span class="d-none d-md-inline">{{ $data->name ?? 'Admin' }}</span>
        </a>
        <ul class="dropdown-menu dropdown-menu-lg dropdown-menu-end">

          <li class="user-footer">
            <a href="{{ url('logout') }}" class="btn btn-default btn-flat float-end">Logout</a>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</nav>
<aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
  <!--begin::Sidebar Brand-->
  <div class="sidebar-brand bg-light justify-content-start">
    <!--begin::Brand Link-->
    <a href="{{ url('admin') }}" class="brand-link mx-3">
      <!--begin::Brand Image-->
      <img
        src="{{ asset('assets/images/logo.png') }}"
        alt="ICC"
        class="brand-image" />
      <!--end::Brand Image-->
      <!--begin::Brand Text-->
      <span class="text-dark">SellWithGurvinder</span>
      <!--end::Brand Text-->
    </a>
    <!--end::Brand Link-->
  </div>
  <!--end::Sidebar Brand-->
  <!--begin::Sidebar Wrapper-->
  <div class="sidebar-wrapper">
    <nav class="mt-2">
      <!--begin::Sidebar Menu-->
      <ul
        class="nav sidebar-menu flex-column"
        data-lte-toggle="treeview"
        role="menu"
        data-accordion="false">
        <li class="nav-item menu-open">
          <a href="{{ url('admin') }}" class="nav-link active">
            <i class="nav-icon bi bi-speedometer"></i>
            <p>
              Dashboard
            </p>
          </a>

        </li>
        <li class="nav-item">
          <a href="{{ url('category') }}" class="nav-link">
            <i class="nav-icon bi bi-box-seam-fill"></i>
            <p>
              Category
            </p>
          </a>
        </li>

        <li class="nav-item">
          <a href="{{ url('property') }}" class="nav-link">
            <i class="nav-icon bi bi-building"></i>
            <p>
              Property
            </p>
          </a>
        </li>
         <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="nav-icon bi bi-people-fill"></i>
            <p>
              Customer
              <i class="right bi bi-chevron-right"></i>
            </p>
          </a>
          <ul class="nav nav-treeview">
            <li class="nav-item">
              <a href="{{ url('add-customer') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>Add</p>
              </a>
            </li>
            <li class="nav-item">
              <a href="{{ url('view-customer') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>View</p>
              </a>
            </li>
          </ul>
        </li>
         <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="nav-icon bi bi-person-badge-fill"></i>
            <p>
              Staff
              <i class="right bi bi-chevron-right"></i>
            </p>
          </a>
          <ul class="nav nav-treeview">
            <li class="nav-item">
              <a href="{{ url('add-staff') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>Add</p>
              </a>
            </li>
            <li class="nav-item">
              <a href="{{ url('view-staff') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>View</p>
              </a>
            </li>
          </ul>
        </li>
        <li class="nav-item">
          <a href="{{ url('registeredusers') }}" class="nav-link">
            <i class="nav-icon bi bi-boxes"></i>
            <p>
              Registered Users
            </p>
          </a>
        </li>

        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="nav-icon bi bi-map-fill"></i>
            <p>
              County Pages (IN)
              <i class="right bi bi-chevron-right"></i>
            </p>
          </a>
          <ul class="nav nav-treeview">
            <li class="nav-item">
              <a href="{{ url('admin/county-pages/create') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>Create County Page</p>
              </a>
            </li>
            <li class="nav-item">
              <a href="{{ url('admin/county-pages') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>All 9 County Pages</p>
              </a>
            </li>
          </ul>
        </li>

        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="nav-icon bi bi-globe"></i>
            <p>
              Country Pages
              <i class="right bi bi-chevron-right"></i>
            </p>
          </a>
          <ul class="nav nav-treeview">
            <li class="nav-item">
              <a href="{{ url('admin/country-pages/create') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>Create Page</p>
              </a>
            </li>
            <li class="nav-item">
              <a href="{{ url('admin/country-pages') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>All Pages</p>
              </a>
            </li>
          </ul>
        </li>


        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="nav-icon bi bi-tree-fill"></i>
            <p>
              Blog
              <i class="right bi bi-chevron-right"></i>
            </p>
          </a>
          <ul class="nav nav-treeview">
            <li class="nav-item">
              <a href="{{ url('create-blog') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>Create</p>
              </a>
            </li>
            <li class="nav-item">
              <a href="{{ url('view-blog') }}" class="nav-link">
                <i class="bi bi-circle nav-icon"></i>
                <p>View</p>
              </a>
            </li>
          </ul>
        </li>


        <li class="nav-item">
          <a href="{{ url('gallery') }}" class="nav-link">

            <i class="nav-icon bi bi-images"></i>
            <p>Gallery</p>
          </a>
        </li>
        <li class="nav-item">
          <a href="{{ url('enquiry') }}" class="nav-link">
            <i class="nav-icon bi bi-chat-dots"></i>
            <p>Contact Enquiry</p>
          </a>
        </li>
        <li class="nav-item">
          <a href="{{ url('changepassword') }}" class="nav-link">
            <i class="nav-icon bi bi-lock"></i>
            <p>Change Password</p>
          </a>
        </li>
        <li class="nav-item">
          <a href="{{ url('logout') }}" class="nav-link">
            <i class="nav-icon bi-box-arrow-right"></i>
            <p>Logout</p>
          </a>
        </li>

      </ul>
      <!--end::Sidebar Menu-->
    </nav>
  </div>
  <!--end::Sidebar Wrapper-->
</aside>
