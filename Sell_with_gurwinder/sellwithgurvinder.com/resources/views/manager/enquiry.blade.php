<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enquiry Management | Manager Panel | Sell With Gurvinder</title>
  @include("manager.link")
</head>

<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
  <div class="app-wrapper">
    @include("manager.header")
    <main class="app-main">
      <!-- App Content Header -->
      <div class="app-content-header">
        <div class="container-fluid">
          <div class="row">
            <div class="col-sm-6">
              <h3 class="mb-0">Contact &amp; Appointment Enquiries</h3>
            </div>
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-end">
                <li class="breadcrumb-item"><a href="{{ url('manager') }}">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Enquiry</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div class="app-content">
        <div class="container-fluid">
          <!-- Flash Messages -->
          @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show" role="alert">
              <i class="bi bi-check-circle-fill me-2"></i> {{ session('success') }}
              <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
          @endif
          @if(session('error'))
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
              <i class="bi bi-exclamation-triangle-fill me-2"></i> {{ session('error') }}
              <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
          @endif

          <div class="row">
            <div class="col-lg-12">
              <div class="card mb-4 shadow-sm">
                <div class="card-header d-flex justify-content-between align-items-center">
                  <h3 class="card-title m-0">All Enquiries</h3>
                  <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addEnquiryModal">
                    <i class="bi bi-plus-circle me-1"></i> Add New Enquiry
                  </button>
                </div>
                <div class="card-body table-responsive p-0">
                  <table class="table table-bordered table-striped table-hover m-0 align-middle">
                    <thead class="table-dark" align="center">
                      <tr style="font-size: 0.88rem;">
                        <th style="width: 50px;">Sr</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Contact</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th style="width: 170px;">Actions</th>
                      </tr>
                    </thead>
                    <tbody align="center">
                    @forelse($contact as $datas)
                      <tr>
                        <td>{{ $loop->iteration }}</td>
                        <td class="fw-semibold text-start">{{ $datas->fullname }}</td>
                        <td class="text-start">{{ $datas->email }}</td>
                        <td>{{ $datas->phone ?? 'N/A' }}</td>
                        <td class="text-start" style="max-width: 220px;">
                          <span class="d-inline-block text-truncate" style="max-width: 210px;" title="{{ $datas->subject }}">
                            {{ $datas->subject ?? 'General Inquiry' }}
                          </span>
                        </td>
                        <td class="text-start" style="max-width: 200px;">
                          <span class="d-inline-block text-truncate" style="max-width: 190px;" title="{{ $datas->message }}">
                            {{ $datas->message ?: 'No message provided' }}
                          </span>
                        </td>
                        <td>
                          <div class="btn-group btn-group-sm" role="group">
                            <!-- View Button -->
                            <button type="button" class="btn btn-info btn-view" 
                              data-id="{{ $datas->id }}"
                              data-name="{{ $datas->fullname }}"
                              data-email="{{ $datas->email }}"
                              data-contact="{{ $datas->phone }}"
                              data-subject="{{ $datas->subject }}"
                              data-message="{{ $datas->message }}"
                              data-date="{{ $datas->created_at ? $datas->created_at->format('M d, Y h:i A') : 'N/A' }}"
                              title="View Details">
                              <i class="bi bi-eye"></i> View
                            </button>
                            <!-- Edit Button -->
                            <button type="button" class="btn btn-warning btn-edit"
                              data-id="{{ $datas->id }}"
                              data-name="{{ $datas->fullname }}"
                              data-email="{{ $datas->email }}"
                              data-contact="{{ $datas->phone }}"
                              data-subject="{{ $datas->subject }}"
                              data-message="{{ $datas->message }}"
                              title="Edit Enquiry">
                              <i class="bi bi-pencil"></i> Edit
                            </button>
                            <!-- Delete Button -->
                            <a href="{{ url('manager/enquiry/delete/'.$datas->id) }}" 
                               class="btn btn-danger" 
                               onclick="return confirm('Are you sure you want to delete this enquiry?');"
                               title="Delete Enquiry">
                              <i class="bi bi-trash"></i>
                            </a>
                          </div>
                        </td>
                      </tr>
                    @empty
                      <tr>
                        <td colspan="7" class="text-muted py-4">No enquiries found.</td>
                      </tr>
                    @endforelse
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ================= ADD ENQUIRY MODAL ================= -->
      <div class="modal fade" id="addEnquiryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <form action="{{ route('manager.enquiry.add') }}" method="POST">
              @csrf
              <div class="modal-header bg-primary text-white">
                <h5 class="modal-title"><i class="bi bi-plus-circle me-1"></i> Add New Enquiry</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Full Name *</label>
                  <input type="text" name="fullname" class="form-control" placeholder="e.g. John Doe" required>
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Email Address *</label>
                  <input type="email" name="email" class="form-control" placeholder="e.g. john@example.com" required>
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Contact / Phone</label>
                  <input type="text" name="phone" class="form-control" placeholder="e.g. 317-555-0199">
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Subject / Topic</label>
                  <input type="text" name="subject" class="form-control" placeholder="e.g. Appointment Request / House Search">
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Message / Details</label>
                  <textarea name="message" class="form-control" rows="3" placeholder="Enter inquiry or appointment details..."></textarea>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" class="btn btn-primary"><i class="bi bi-save me-1"></i> Save Enquiry</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- ================= VIEW ENQUIRY MODAL ================= -->
      <div class="modal fade" id="viewEnquiryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header bg-info text-white">
              <h5 class="modal-title"><i class="bi bi-eye me-1"></i> Enquiry Details</h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-6">
                  <small class="text-muted d-block">Full Name</small>
                  <strong id="viewModalName" class="fs-6"></strong>
                </div>
                <div class="col-6">
                  <small class="text-muted d-block">Contact Phone</small>
                  <strong id="viewModalContact" class="fs-6"></strong>
                </div>
                <div class="col-12">
                  <small class="text-muted d-block">Email Address</small>
                  <strong id="viewModalEmail" class="fs-6"></strong>
                </div>
                <div class="col-12">
                  <small class="text-muted d-block">Subject</small>
                  <div id="viewModalSubject" class="p-2 bg-light rounded font-weight-bold"></div>
                </div>
                <div class="col-12">
                  <small class="text-muted d-block">Message / Details</small>
                  <div id="viewModalMessage" class="p-3 bg-light rounded" style="white-space: pre-wrap; min-height: 80px;"></div>
                </div>
                <div class="col-12 text-end">
                  <small class="text-muted">Received Date: <span id="viewModalDate"></span></small>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ================= EDIT ENQUIRY MODAL ================= -->
      <div class="modal fade" id="editEnquiryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <form action="{{ route('manager.enquiry.update') }}" method="POST">
              @csrf
              <input type="hidden" name="id" id="editModalId">
              <div class="modal-header bg-warning text-dark">
                <h5 class="modal-title"><i class="bi bi-pencil-square me-1"></i> Edit Enquiry</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Full Name *</label>
                  <input type="text" name="fullname" id="editModalName" class="form-control" required>
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Email Address *</label>
                  <input type="email" name="email" id="editModalEmail" class="form-control" required>
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Contact / Phone</label>
                  <input type="text" name="phone" id="editModalContact" class="form-control">
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Subject / Topic</label>
                  <input type="text" name="subject" id="editModalSubject" class="form-control">
                </div>
                <div class="mb-3">
                  <label class="form-label font-weight-bold">Message / Details</label>
                  <textarea name="message" id="editModalMessage" class="form-control" rows="3"></textarea>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" class="btn btn-warning"><i class="bi bi-check-circle me-1"></i> Update Enquiry</button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </main>
    @include("manager.footer")
  </div>
  @include("manager.script")
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
  <script>
    $(document).ready(function() {
      // View Modal Trigger
      $('.btn-view').on('click', function() {
        $('#viewModalName').text($(this).data('name') || 'N/A');
        $('#viewModalContact').text($(this).data('contact') || 'N/A');
        $('#viewModalEmail').text($(this).data('email') || 'N/A');
        $('#viewModalSubject').text($(this).data('subject') || 'General Inquiry');
        $('#viewModalMessage').text($(this).data('message') || 'No message provided.');
        $('#viewModalDate').text($(this).data('date') || 'N/A');

        const viewModal = new bootstrap.Modal(document.getElementById('viewEnquiryModal'));
        viewModal.show();
      });

      // Edit Modal Trigger
      $('.btn-edit').on('click', function() {
        $('#editModalId').val($(this).data('id'));
        $('#editModalName').val($(this).data('name'));
        $('#editModalEmail').val($(this).data('email'));
        $('#editModalContact').val($(this).data('contact'));
        $('#editModalSubject').val($(this).data('subject'));
        $('#editModalMessage').val($(this).data('message'));

        const editModal = new bootstrap.Modal(document.getElementById('editEnquiryModal'));
        editModal.show();
      });
    });
  </script>
</body>

</html>
