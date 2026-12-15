<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login | Sell With Gurvinder</title>
  @include('link')
</head>
<body>
@include('header')

<section style="min-height:100vh; background:var(--parchment); display:flex; align-items:center; justify-content:center; padding:80px 20px;">
  <div style="width:100%; max-width:460px;">
    <div style="text-align:center; margin-bottom:40px;">
      <a href="{{ url('/') }}">
        <img src="{{ asset('assets/images/logo.png') }}" alt="Sell With Gurvinder" style="height:56px; margin-bottom:14px;">
      </a>
      <h1 style="font-family:var(--font-display); font-size:2rem; color:var(--pine); margin:0;">Welcome back</h1>
      <p style="color:var(--ink-soft); margin-top:8px;">Sign in to your account</p>
    </div>

    @if(session('error'))
    <div style="background:rgba(180,40,40,0.08); border:1.5px solid rgba(180,40,40,0.4); color:#b42828; padding:14px 18px; border-radius:10px; margin-bottom:20px; font-size:0.9rem;">
      ⚠️ {{ session('error') }}
    </div>
    @endif

    <div style="background:#fff; border-radius:20px; padding:40px; box-shadow:0 8px 40px rgba(28,43,34,0.08);">
      <form method="post" action="{{ url('loginform') }}">
        @csrf
        <div class="contact-field-group" style="margin-bottom:20px;">
          <label for="email">Email Address</label>
          <input type="email" name="email" id="email" placeholder="you@example.com" required>
        </div>
        <div class="contact-field-group" style="margin-bottom:28px;">
          <label for="password">Password</label>
          <input type="password" name="password" id="password" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%; padding:16px; font-size:1rem;">Sign In →</button>
      </form>
      <p style="text-align:center; margin-top:20px; font-size:0.9rem; color:var(--ink-soft);">
        Don't have an account? <a href="{{ url('/register') }}" style="color:var(--clay); font-weight:600;">Register →</a>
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
