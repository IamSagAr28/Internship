<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog – Indiana Real Estate Insights | Sell With Gurvinder</title>
  <meta name="description" content="Expert insights on Indiana real estate, market trends, county guides, and tips for buying, selling, and investing across Central Indiana.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/swg3.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Insights & Guides</span>
    <h1 class="page-hero-title">Indiana Real Estate Blog</h1>
    <p class="page-hero-sub">Stay up to date with the latest housing market news, buying and selling tips, and neighborhood breakdowns across major Central Indiana counties.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Blog</span>
    </div>
  </div>
</section>

<!-- ============ BLOG GRID ============ -->
<section style="padding:90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Latest Articles</span>
      <h2 class="section-title">Market Insights</h2>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:32px;">
      @forelse($blogdata as $blog)
      @php
        $imgSrc = asset('assets/images/swg3.jpg');
        if (!empty($blog->coverimage)) {
            if (\Illuminate\Support\Str::startsWith($blog->coverimage, ['http://', 'https://'])) {
                $imgSrc = $blog->coverimage;
            } elseif (file_exists(public_path('uploads/' . $blog->coverimage))) {
                $imgSrc = asset('uploads/' . $blog->coverimage);
            } elseif (file_exists(public_path('assets/images/' . $blog->coverimage))) {
                $imgSrc = asset('assets/images/' . $blog->coverimage);
            }
        }
      @endphp
      <article class="reveal" style="background:#fff; border-radius:20px; overflow:hidden; box-shadow:0 4px 30px rgba(28,43,34,0.08); display:flex; flex-direction:column; transition:transform 0.3s, box-shadow 0.3s;">
        <div style="overflow:hidden; height:220px;">
          <img src="{{ $imgSrc }}" alt="{{ $blog->blogtitle }}"
               style="width:100%; height:100%; object-fit:cover; display:block; transition:transform 0.4s;">
        </div>
        <div style="padding:28px 28px 16px; flex:1; display:flex; flex-direction:column;">
          <h3 style="font-family:var(--font-display); font-size:1.2rem; color:var(--pine); margin-bottom:12px; line-height:1.4;">
            <a href="{{ url('detailblog') }}/{{ $blog->id }}" style="text-decoration:none; color:inherit;">{{ $blog->blogtitle }}</a>
          </h3>
          <div style="margin-top:auto; padding-top:20px; border-top:1px solid rgba(201,168,76,0.15);">
            <a href="{{ url('detailblog') }}/{{ $blog->id }}" class="pillar-link">
              Read Article
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          </div>
        </div>
      </article>
      @empty
      <div style="grid-column:1/-1; text-align:center; padding:60px 20px; background:#fff; border-radius:16px;">
        <h3 style="font-family:var(--font-display); color:var(--pine);">No Articles Found</h3>
        <p style="color:var(--ink-soft);">Check back soon for the latest real estate news and market insights.</p>
      </div>
      @endforelse
    </div>
  </div>
</section>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Have questions about the<br>Indiana market?</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call Gurvinder</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Schedule a Consultation</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')
</body>
</html>
