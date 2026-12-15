<!-- ============ APPOINTMENT BOOKING MODAL & CALENDAR SYSTEM ============ -->
<div id="appointmentModal" class="apt-modal-overlay" aria-hidden="true" role="dialog">
  <div class="apt-modal-card">
    <button type="button" class="apt-modal-close" id="closeAptModal" aria-label="Close modal">&times;</button>
    
    <div class="apt-modal-header">
      <div class="apt-badge">
        <i class="fa-regular fa-calendar-check"></i> Consultation Booking
      </div>
      <h3>Schedule a Consultation</h3>
      <p>Select your preferred date, time, and service topic to meet with Gurvinder Singh.</p>
    </div>

    @if(session('success'))
      <div class="apt-alert-success">
        <i class="fa-solid fa-circle-check"></i> {{ session('success') }}
      </div>
    @endif

    <form action="{{ route('contactform') }}" method="POST" class="apt-form" id="aptBookingForm">
      @csrf
      <input type="hidden" name="subject" id="aptSubjectInput" value="Appointment Request">

      <!-- Step 1: Select Service -->
      <div class="apt-form-group">
        <label class="apt-label"><i class="fa-solid fa-list-check"></i> Select Topic / Service</label>
        <div class="apt-services-grid">
          <label class="apt-service-chip active">
            <input type="radio" name="apt_service" value="Home Buying Consultation" checked onchange="updateAptSubject()">
            <span>🏡 Buying a Home</span>
          </label>
          <label class="apt-service-chip">
            <input type="radio" name="apt_service" value="Home Selling Consultation" onchange="updateAptSubject()">
            <span>🏷️ Selling Property</span>
          </label>
          <label class="apt-service-chip">
            <input type="radio" name="apt_service" value="Lease/Rent Options Inquiry" onchange="updateAptSubject()">
            <span>🔑 Lease/Rent Options</span>
          </label>
          <label class="apt-service-chip">
            <input type="radio" name="apt_service" value="Real Estate Investment" onchange="updateAptSubject()">
            <span>📈 Real Estate Investment</span>
          </label>
        </div>
      </div>

      <!-- Step 2: Date & Time Picker -->
      <div class="apt-datetime-row">
        <div class="apt-form-group flex-1">
          <label class="apt-label" for="aptDate"><i class="fa-regular fa-calendar-days"></i> Preferred Date</label>
          <input type="date" id="aptDate" class="apt-input" required min="{{ date('Y-m-d') }}" value="{{ date('Y-m-d', strtotime('+1 day')) }}" onchange="updateAptSubject()">
        </div>
        <div class="apt-form-group flex-1">
          <label class="apt-label" for="aptTime"><i class="fa-regular fa-clock"></i> Preferred Time Slot</label>
          <select id="aptTime" class="apt-input" required onchange="updateAptSubject()">
            <option value="09:00 AM - Morning">09:00 AM (Morning)</option>
            <option value="11:30 AM - Morning">11:30 AM (Late Morning)</option>
            <option value="02:00 PM - Afternoon" selected>02:00 PM (Afternoon)</option>
            <option value="04:30 PM - Late Afternoon">04:30 PM (Late Afternoon)</option>
            <option value="06:30 PM - Evening">06:30 PM (Evening)</option>
          </select>
        </div>
      </div>

      <!-- Step 3: Contact Details -->
      <div class="apt-datetime-row">
        <div class="apt-form-group flex-1">
          <label class="apt-label" for="aptName"><i class="fa-regular fa-user"></i> Full Name</label>
          <input type="text" id="aptName" name="name" class="apt-input" placeholder="e.g. John Smith" required>
        </div>
        <div class="apt-form-group flex-1">
          <label class="apt-label" for="aptPhone"><i class="fa-solid fa-phone"></i> Phone Number</label>
          <input type="tel" id="aptPhone" name="contact" class="apt-input" placeholder="e.g. 317-555-0199" required>
        </div>
      </div>

      <div class="apt-form-group">
        <label class="apt-label" for="aptEmail"><i class="fa-regular fa-envelope"></i> Email Address</label>
        <input type="email" id="aptEmail" name="email" class="apt-input" placeholder="name@example.com" required>
      </div>

      <div class="apt-form-group">
        <label class="apt-label" for="aptMessage"><i class="fa-regular fa-comment-dots"></i> Additional Notes / Property Address (Optional)</label>
        <textarea id="aptMessage" name="message" class="apt-input apt-textarea" rows="2" placeholder="Tell us a bit about your property search or questions..."></textarea>
      </div>

      <button type="submit" class="apt-btn-submit">
        <span><i class="fa-solid fa-calendar-check"></i> Confirm & Schedule Consultation</span>
      </button>
    </form>

    <div class="apt-modal-footer">
      <p>Prefer quick phone call? Call Gurvinder directly at <a href="tel:317-832-6775">317-832-6775</a></p>
    </div>
  </div>
</div>

<style>
/* Appointment Modal CSS */
.apt-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 15, 12, 0.75);
  backdrop-filter: blur(10px);
  z-index: 100000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.apt-modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.apt-modal-card {
  background: #ffffff;
  width: 100%;
  max-width: 580px;
  border-radius: 24px;
  padding: 32px;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
  transform: translateY(20px) scale(0.96);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid rgba(201, 168, 76, 0.3);
}

.apt-modal-overlay.active .apt-modal-card {
  transform: translateY(0) scale(1);
}

.apt-modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #f4f1ea;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 1.4rem;
  color: #1C2B22;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.2s;
}

.apt-modal-close:hover {
  background: #C9A84C;
  color: #fff;
  transform: rotate(90deg);
}

.apt-modal-header {
  margin-bottom: 24px;
}

.apt-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(201, 168, 76, 0.15);
  color: #A88230;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 6px 12px;
  border-radius: 20px;
  margin-bottom: 10px;
}

.apt-modal-header h3 {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.65rem;
  color: #1C2B22;
  margin: 0 0 6px 0;
  font-weight: 700;
}

.apt-modal-header p {
  font-size: 0.88rem;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.apt-form-group {
  margin-bottom: 18px;
}

.apt-datetime-row {
  display: flex;
  gap: 14px;
}

.flex-1 {
  flex: 1;
}

.apt-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: #1C2B22;
  margin-bottom: 8px;
}

.apt-services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.apt-service-chip {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  background: #f9f8f4;
  border: 1.5px solid #e5e0d3;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 600;
  color: #444;
  transition: all 0.2s;
  user-select: none;
}

.apt-service-chip input {
  display: none;
}

.apt-service-chip.active,
.apt-service-chip:has(input:checked) {
  background: rgba(201, 168, 76, 0.12);
  border-color: #C9A84C;
  color: #1C2B22;
}

.apt-input {
  width: 100%;
  padding: 12px 14px;
  background: #f9f8f4;
  border: 1.5px solid #e5e0d3;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #1C2B22;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.apt-input:focus {
  outline: none;
  border-color: #C9A84C;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(201, 168, 76, 0.2);
}

.apt-textarea {
  resize: vertical;
}

.apt-btn-submit {
  width: 100%;
  padding: 14px 20px;
  background: linear-gradient(135deg, #C9A84C 0%, #a88230 100%);
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(201, 168, 76, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 6px;
}

.apt-btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(201, 168, 76, 0.45);
}

.apt-modal-footer {
  margin-top: 18px;
  text-align: center;
  font-size: 0.8rem;
  color: #777;
  border-top: 1px solid #efece4;
  padding-top: 14px;
}

.apt-modal-footer a {
  color: #C9A84C;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 540px) {
  .apt-datetime-row {
    flex-direction: column;
    gap: 0;
  }
  .apt-services-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script>
function updateAptSubject() {
  const service = document.querySelector('input[name="apt_service"]:checked')?.value || 'Consultation';
  const date = document.getElementById('aptDate')?.value || '';
  const time = document.getElementById('aptTime')?.value || '';
  const subjectInput = document.getElementById('aptSubjectInput');
  if (subjectInput) {
    subjectInput.value = `Appointment Request: ${service} on ${date} at ${time}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('appointmentModal');
  const closeBtn = document.getElementById('closeAptModal');
  
  window.openAppointmentModal = function(serviceName) {
    if (modal) {
      if (serviceName) {
        const radios = document.querySelectorAll('input[name="apt_service"]');
        radios.forEach(r => {
          if (r.value.toLowerCase().includes(serviceName.toLowerCase())) {
            r.checked = true;
            r.closest('.apt-service-chip')?.classList.add('active');
          } else {
            r.closest('.apt-service-chip')?.classList.remove('active');
          }
        });
      }
      updateAptSubject();
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }
  };

  window.closeAppointmentModal = function() {
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', closeAppointmentModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeAppointmentModal();
      }
    });
  }

  // Radio button active class toggle
  const chips = document.querySelectorAll('.apt-service-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
});
</script>
