<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Register | Sell With Gurvinder</title>
  @include('link')
</head>
<body>
@include('header')

<section style="min-height:100vh; background:var(--parchment); display:flex; align-items:center; justify-content:center; padding:80px 20px;">
  <div style="width:100%; max-width:500px;">
    <div style="text-align:center; margin-bottom:40px;">
      <a href="{{ url('/') }}">
        <img src="{{ asset('assets/images/logo.png') }}" alt="Sell With Gurvinder" style="height:56px; margin-bottom:14px;">
      </a>
      <h1 style="font-family:var(--font-display); font-size:2rem; color:var(--pine); margin:0;">Create Account</h1>
      <p style="color:var(--ink-soft); margin-top:8px;">Join to track properties and connect with Gurvinder</p>
    </div>

    @if(session('success'))
    <div style="background:rgba(45,90,62,0.1); border:1.5px solid var(--pine); color:var(--pine); padding:14px 18px; border-radius:10px; margin-bottom:20px; font-size:0.9rem;">
      ✅ {{ session('success') }}
    </div>
    @endif

    <div style="background:#fff; border-radius:20px; padding:40px; box-shadow:0 8px 40px rgba(28,43,34,0.08);">
      <form action="{{ url('/registerform') }}" method="post">
        @csrf
        <div style="display:grid; grid-template-columns:1fr; gap:18px;">
          <div class="contact-field-group">
            <label for="reg-name">Username</label>
            <input type="text" name="name" id="reg-name" placeholder="Your name" required>
          </div>
          <div class="contact-field-group">
            <label for="reg-email">Email Address</label>
            <input type="email" name="email" id="reg-email" placeholder="you@example.com" required>
          </div>
          <div class="contact-field-group">
            <label for="reg-contact">Phone Number</label>
            <input type="text" name="contact" id="reg-contact" placeholder="317-xxx-xxxx">
          </div>
          <div class="contact-field-group">
            <label for="reg-city">City</label>
            <input type="text" name="city" id="reg-city" placeholder="Greenwood, IN">
          </div>
          <div class="contact-field-group">
            <label for="reg-password">Password</label>
            <input type="password" name="password" id="reg-password" placeholder="Choose a password" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%; padding:16px; font-size:1rem; margin-top:8px;">Create Account →</button>
        </div>
      </form>
      <p style="text-align:center; margin-top:20px; font-size:0.9rem; color:var(--ink-soft);">
        Already have an account? <a href="{{ url('/login') }}" style="color:var(--clay); font-weight:600;">Sign in →</a>
      </p>
    </div>
  </div>
</section>

<style>
.contact-field-group { display:flex; flex-direction:column; gap:8px; }
.contact-field-group label { font-size:0.78rem; font-weight:600; color:var(--pine); text-transform:uppercase; letter-spacing:0.08em; }
.contact-field-group input { width:100%; padding:14px 16px; border:1.5px solid rgba(28,43,34,0.15); border-radius:10px; font-family:var(--font-body); font-size:0.95rem; color:var(--ink); background:#faf9f5; transition:border-color 0.2s; outline:none; box-sizing:border-box; }
.contact-field-group input:focus { border-color:var(--clay); background:#fff; }
</style>

@include('script')
</body>
</html>
