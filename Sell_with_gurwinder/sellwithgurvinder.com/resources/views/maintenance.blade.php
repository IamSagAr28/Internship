<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scheduled Maintenance | Sell With Gurvinder</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/x-icon" href="{{ asset('assets/images/logo.png') }}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  
  <style>
    :root {
      --pine: #1C1209;
      --limestone: #FAF8F3;
      --clay: #C9A84C;
      --clay-hover: #b8953c;
      --sage: #8A7E6B;
      --font-display: "Fraunces", Georgia, serif;
      --font-body: "Inter", -apple-system, sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--font-body);
      background: radial-gradient(circle at 50% 20%, #2A1D11 0%, #150D06 100%);
      color: var(--limestone);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 40px 20px 24px;
      overflow-x: hidden;
      position: relative;
    }
    .ambient-glow {
      position: absolute;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(201, 168, 76, 0.12) 0%, rgba(0,0,0,0) 70%);
      top: 10%;
      left: 50%;
      transform: translateX(-50%);
      pointer-events: none;
      z-index: 1;
    }
    .main-box {
      position: relative;
      z-index: 2;
      max-width: 720px;
      width: 100%;
      text-align: center;
      margin: auto 0;
    }
    .logo-wrap {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 28px;
    }
    .logo-img {
      width: 64px;
      height: 64px;
      object-fit: contain;
      filter: drop-shadow(0 4px 12px rgba(0,0,0,0.4));
    }
    .brand-title {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: #fff;
    }
    .brand-title em {
      font-style: italic;
      color: var(--clay);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 18px;
      border-radius: 999px;
      background: rgba(201, 168, 76, 0.14);
      border: 1px solid rgba(201, 168, 76, 0.35);
      color: var(--clay);
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 24px;
    }
    .badge i {
      font-size: 0.75rem;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.9); }
    }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 5vw, 3.4rem);
      font-weight: 700;
      line-height: 1.15;
      margin-bottom: 18px;
      color: #fff;
    }
    p.lead {
      font-size: 1.1rem;
      line-height: 1.7;
      color: rgba(250, 248, 243, 0.78);
      max-width: 600px;
      margin: 0 auto 36px;
    }
    .contact-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 36px;
    }
    .contact-card {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(201, 168, 76, 0.2);
      border-radius: 14px;
      padding: 20px 16px;
      text-decoration: none;
      color: inherit;
      transition: all 0.25s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .contact-card:hover {
      background: rgba(201, 168, 76, 0.1);
      border-color: var(--clay);
      transform: translateY(-2px);
    }
    .contact-icon {
      font-size: 1.3rem;
      color: var(--clay);
      margin-bottom: 2px;
    }
    .contact-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: rgba(250, 248, 243, 0.6);
      font-weight: 600;
    }
    .contact-val {
      font-size: 0.95rem;
      font-weight: 600;
      color: #fff;
    }
    .social-links {
      display: flex;
      justify-content: center;
      gap: 14px;
      margin-bottom: 30px;
    }
    .social-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--limestone);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.25s;
      text-decoration: none;
    }
    .social-btn:hover {
      background: var(--clay);
      color: var(--pine);
      border-color: var(--clay);
      transform: translateY(-2px);
    }
    /* CLIENT LOGIN MODAL / TOGGLE */
    .footer-bar {
      position: relative;
      z-index: 2;
      font-size: 0.8rem;
      color: rgba(250, 248, 243, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 24px;
    }
    .client-access-trigger {
      background: none;
      border: none;
      color: rgba(201, 168, 76, 0.7);
      font-size: 0.8rem;
      cursor: pointer;
      text-decoration: underline;
      font-family: inherit;
      transition: color 0.2s;
    }
    .client-access-trigger:hover {
      color: var(--clay);
    }
    /* Access Modal */
    .access-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(10, 6, 3, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 9999;
    }
    .access-modal {
      background: #1C1209;
      border: 1px solid rgba(201, 168, 76, 0.4);
      box-shadow: 0 20px 50px rgba(0,0,0,0.7);
      border-radius: 20px;
      padding: 36px 30px;
      max-width: 420px;
      width: 100%;
      text-align: center;
      position: relative;
    }
    .modal-close {
      position: absolute;
      top: 14px;
      right: 18px;
      background: none;
      border: none;
      color: rgba(250, 248, 243, 0.5);
      font-size: 1.4rem;
      cursor: pointer;
    }
    .modal-close:hover { color: #fff; }
    .access-input {
      width: 100%;
      padding: 13px 16px;
      border-radius: 10px;
      border: 1.5px solid rgba(201, 168, 76, 0.35);
      background: rgba(255,255,255,0.06);
      color: #fff;
      font-size: 1rem;
      margin: 18px 0 14px;
      outline: none;
      text-align: center;
    }
    .access-input:focus {
      border-color: var(--clay);
      background: rgba(255,255,255,0.1);
    }
    .access-btn {
      width: 100%;
      padding: 13px;
      border-radius: 10px;
      background: var(--clay);
      color: var(--pine);
      font-weight: 700;
      font-size: 0.95rem;
      border: none;
      cursor: pointer;
      transition: background 0.25s;
    }
    .access-btn:hover {
      background: var(--clay-hover);
    }
    .error-msg {
      background: rgba(220, 53, 69, 0.15);
      border: 1px solid rgba(220, 53, 69, 0.4);
      color: #ff8585;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.85rem;
      margin-bottom: 12px;
    }
  </style>
</head>
<body>

  <div class="ambient-glow"></div>

  <div class="main-box">
    
    <div class="logo-wrap">
      <img src="{{ asset('assets/images/logo.png') }}" alt="Sell With Gurvinder Logo" class="logo-img" onerror="this.src='{{ asset('assets/images/logo.webp') }}'">
      <div class="brand-title">Sell With <em>Gurvinder</em></div>
    </div>

    <div>
      <span class="badge"><i class="fa-solid fa-circle"></i> Scheduled Maintenance & Updates</span>
    </div>

    <h1>We're Upgrading Our Platform</h1>

    <p class="lead">
      We are currently performing brief scheduled enhancements to provide an even better Indiana real estate experience. We will be back online shortly!
    </p>

    <!-- Direct Reach-out Grid -->
    <div class="contact-grid">
      <a href="tel:317-832-6775" class="contact-card">
        <div class="contact-icon"><i class="fa-solid fa-phone"></i></div>
        <div class="contact-label">Call Gurvinder</div>
        <div class="contact-val">317-832-6775</div>
      </a>
      <a href="tel:765-823-0007" class="contact-card">
        <div class="contact-icon"><i class="fa-solid fa-mobile-screen"></i></div>
        <div class="contact-label">Secondary Direct</div>
        <div class="contact-val">765-823-0007</div>
      </a>
      <a href="mailto:Info@sellwithgurvinder.com" class="contact-card">
        <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
        <div class="contact-label">Email Support</div>
        <div class="contact-val">Info@sellwithgurvinder.com</div>
      </a>
    </div>

    <!-- Socials -->
    <div class="social-links">
      <a href="https://www.facebook.com/gurvinder.singh.502578" target="_blank" class="social-btn" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
      <a href="https://www.instagram.com/megurvindersingh2023/" target="_blank" class="social-btn" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
      <a href="https://www.tiktok.com/@gurvindersinghrealtor" target="_blank" class="social-btn" title="TikTok"><i class="fa-brands fa-tiktok"></i></a>
    </div>

  </div>

  <!-- Bottom Footer with Private Client Access Button -->
  <div class="footer-bar">
    <span>© <script>document.write(new Date().getFullYear());</script> Sell With Gurvinder. All rights reserved.</span>
    <span>·</span>
    <button type="button" class="client-access-trigger" onclick="openAccessModal()">Client Preview Access</button>
  </div>

  <!-- Client Access Key Modal -->
  <div class="access-modal-overlay" id="accessModal">
    <div class="access-modal">
      <button type="button" class="modal-close" onclick="closeAccessModal()">&times;</button>
      <div style="font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; color: #fff; margin-bottom: 6px;">Client Private Preview</div>
      <p style="font-size: 0.85rem; color: rgba(250,248,243,0.7);">Enter your preview access key to review the live website:</p>

      @if(session('access_error'))
        <div class="error-msg" style="margin-top: 14px;">{{ session('access_error') }}</div>
      @endif

      <form method="POST" action="{{ url('/client-access') }}">
        @csrf
        <input type="password" name="access_key" class="access-input" placeholder="Enter Access Key" autofocus required>
        <button type="submit" class="access-btn">Enter Website →</button>
      </form>
    </div>
  </div>

  <script>
    function openAccessModal() {
      document.getElementById('accessModal').style.display = 'flex';
      var inp = document.querySelector('input[name="access_key"]');
      if (inp) inp.focus();
    }
    function closeAccessModal() {
      document.getElementById('accessModal').style.display = 'none';
    }
    // Automatically open modal if there was an access error
    @if(session('access_error'))
      openAccessModal();
    @endif
  </script>

</body>
</html>
