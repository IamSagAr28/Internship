<!-- Floating Contact Widget (WhatsApp, Phone Call, & Appointment Calendar) -->
@include('appointment-modal')

<div class="floating-contact-wrapper" id="floatingContactWrapper">
  <!-- Calendar Appointment Button -->
  <button type="button" 
          onclick="openAppointmentModal()"
          class="floating-btn calendar-btn" 
          title="Schedule a Consultation"
          aria-label="Schedule a Consultation">
    <i class="fa-regular fa-calendar-days"></i>
    <span class="floating-tooltip">Schedule a Consultation</span>
  </button>

  <!-- WhatsApp Button -->
  <a href="https://wa.me/13178326775?text=Hello%20Gurvinder%2C%20I%20am%20interested%20in%20Indiana%20real%20estate%20properties." 
     target="_blank" 
     rel="noopener noreferrer" 
     class="floating-btn whatsapp-btn" 
     title="Chat on WhatsApp"
     aria-label="Chat on WhatsApp">
    <i class="fa-brands fa-whatsapp"></i>
    <span class="floating-tooltip">WhatsApp Us</span>
  </a>

  <!-- Direct Phone Call Button -->
  <a href="tel:317-832-6775" 
     class="floating-btn phone-btn" 
     title="Call 317-832-6775"
     aria-label="Call Gurvinder Singh">
    <i class="fa-solid fa-phone"></i>
    <span class="floating-tooltip">Call Now</span>
  </a>
</div>

<style>
.floating-contact-wrapper {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
}

.floating-btn {
  position: relative;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.55rem;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  backdrop-filter: blur(8px);
}

.floating-btn:hover {
  transform: scale(1.12);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
  color: #ffffff;
}

/* Calendar Appointment Button Styling */
.calendar-btn {
  background: linear-gradient(135deg, #1C2B22 0%, #0d1611 100%);
  border: 1px solid rgba(201, 168, 76, 0.6);
  color: #C9A84C;
  cursor: pointer;
}
.calendar-btn i {
  color: #C9A84C;
}

/* WhatsApp Styling */
.whatsapp-btn {
  background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
  animation: pulse-whatsapp 2.5s infinite;
}

/* Phone Styling */
.phone-btn {
  background: linear-gradient(135deg, #C9A84C 0%, #1C2B22 100%);
  border: 1px solid rgba(201, 168, 76, 0.4);
}

/* Hover Tooltips */
.floating-tooltip {
  position: absolute;
  right: 68px;
  background: #1C2B22;
  color: #F6F2E9;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transform: translateX(10px);
  transition: all 0.25s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(201, 168, 76, 0.3);
  pointer-events: none;
}

.floating-btn:hover .floating-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
}

@keyframes pulse-whatsapp {
  0% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6);
  }
  70% {
    box-shadow: 0 0 0 16px rgba(37, 211, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
  }
}

@media (max-width: 768px) {
  .floating-contact-wrapper {
    bottom: 20px;
    right: 20px;
    gap: 10px;
  }
  .floating-btn {
    width: 48px;
    height: 48px;
    font-size: 1.35rem;
  }
  .floating-tooltip {
    display: none;
  }
}
</style>
