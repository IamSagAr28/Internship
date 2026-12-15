<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog | Sell With Gurvinder</title>
  <meta name="description" content="Read Indiana real estate insights and expert tips from Gurvinder Singh.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/image_2.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Insights & Guides</span>
    @foreach($blogdata as $blog)
    <h1 class="page-hero-title" style="font-size:clamp(1.5rem,3vw,2.2rem);">{{ $blog->blogtitle }}</h1>
    @break
    @endforeach
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <a href="{{ url('/blog') }}">Blog</a>
      <span class="breadcrumb-sep">/</span>
      <span>Article</span>
    </div>
  </div>
</section>

<!-- ============ BLOG DETAIL ============ -->
<section style="padding:90px 0; background:var(--parchment);">
  <div class="section-inner" style="max-width:860px;">
    @foreach($blogdata as $blog)
    @php
      $detailImgSrc = asset('assets/images/swg3.jpg');
      if (!empty($blog->coverimage)) {
          if (\Illuminate\Support\Str::startsWith($blog->coverimage, ['http://', 'https://'])) {
              $detailImgSrc = $blog->coverimage;
          } elseif (file_exists(public_path('uploads/' . $blog->coverimage))) {
              $detailImgSrc = asset('uploads/' . $blog->coverimage);
          } elseif (file_exists(public_path('assets/images/' . $blog->coverimage))) {
              $detailImgSrc = asset('assets/images/' . $blog->coverimage);
          }
      }
    @endphp
    <article class="reveal">
      <!-- Cover Image -->
      <div style="border-radius:20px; overflow:hidden; margin-bottom:40px; box-shadow:0 20px 50px -15px rgba(28,43,34,0.2);">
        <img src="{{ $detailImgSrc }}" alt="{{ $blog->blogtitle }}"
             style="width:100%; max-height:480px; object-fit:cover; display:block;">
      </div>

      <!-- Article Header -->
      <header style="margin-bottom:36px;">
        <h2 style="font-family:var(--font-display); font-size:2.2rem; color:var(--pine); line-height:1.25; margin-bottom:16px;">{{ $blog->blogtitle }}</h2>
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="background:rgba(201,168,76,0.15); color:var(--clay); padding:6px 14px; border-radius:20px; font-size:0.8rem; font-weight:600; letter-spacing:0.08em; text-transform:uppercase;">Real Estate Insights</span>
        </div>
      </header>

      <!-- Article Body -->
      <div style="font-size:1.05rem; line-height:1.85; color:var(--ink-soft);">
        {!! $blog->blogdiscription !!}
      </div>

      <!-- Author Footer -->
      <div style="margin-top:48px; padding-top:28px; border-top:1px solid rgba(201,168,76,0.2); display:flex; align-items:center; gap:18px;">
        <img src="{{ asset('assets/images/logo.png') }}" alt="Gurvinder Singh" style="width:52px; height:52px; border-radius:50%; object-fit:contain; background:var(--pine); padding:4px;">
        <div>
          <p style="font-weight:700; color:var(--pine); margin:0; font-size:0.95rem;">Gurvinder Singh</p>
          <p style="color:var(--ink-soft); font-size:0.82rem; margin:0;">Licensed Indiana Real Estate Agent · 5 Star Reviews</p>
        </div>
        <a href="{{ url('/contact') }}" class="btn btn-primary" style="margin-left:auto; padding:12px 22px; font-size:0.85rem;">Contact Gurvinder</a>
      </div>
    </article>
    @endforeach

    <!-- Back to blog -->
    <div style="margin-top:40px; text-align:center;">
      <a href="{{ url('/blog') }}" class="btn btn-ghost-dark" style="display:inline-block; padding:12px 28px;">← Back to Blog</a>
    </div>
  </div>
</section>

<style>
.btn-ghost-dark { background:transparent; border:2px solid var(--pine); color:var(--pine); font-weight:600; border-radius:8px; text-decoration:none; display:inline-block; transition:all 0.2s; }
.btn-ghost-dark:hover { background:var(--pine); color:var(--clay); }
</style>

@include('footer')
@include('script')
</body>
</html>
