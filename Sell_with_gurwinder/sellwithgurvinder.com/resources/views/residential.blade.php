<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Residential |  Sell With Gurvinder</title>
  @include('link')
</head>

<body>
  @include('header')

  <section class="hero-wrap hero-wrap-2" style="background-image: url('{{ asset('assets/images/swg6.jpg') }}')" data-stellar-background-ratio="0.5">
    <div class="overlay"></div>
    <div class="container">
      <div class="row no-gutters slider-text align-items-center justify-content-center">
        <div class="col-md-9 ftco-animate text-center">
          <p class="breadcrumbs mb-2"><span class="mr-2"><a href="{{ url('/') }}">Home <i class="fa fa-chevron-right"></i></a></span> <span>Services <i class="fa fa-chevron-right"></i></span></p>
          <h1 class="mb-0 bread">Residential Property</h1>
        </div>
      </div>
    </div>
  </section>

  <section class="ftco-section bg-light">
    <div class="container">
      <div class="row">
        @foreach($property as $p)
        @php
        $pictures = json_decode($p->picture, true);
        $firstImage = isset($pictures[0]) ? 'uploads/properties/' . ltrim($pictures[0], '/') : 'default.jpg';
        @endphp
        <div class="col-md-4 d-flex services align-self-stretch px-4 ftco-animate">
          <div class="d-block services-wrap text-center">
            <div class="img" style="background-image: url('{{  asset($firstImage) }}');"></div>
            <div class="media-body py-4 px-3">
              <h3 class="heading">{{ $p -> title }}</h3>
              <p><span>Location : </span>{{ $p -> location }}</p>
              <p><span>Size : </span>{{ $p -> size }}</p>
              <p><a href="#" class="btn btn-primary">Read more</a></p>
            </div>
          </div>
        </div>
        @endforeach
      </div>
    </div>
  </section>

  <section class="ftco-section bg-light ftco-no-pt">
    <div class="container">
      <div class="row no-gutters justify-content-center pb-5 mb-3">
        <div class="col-md-7 heading-section text-center ftco-animate">
          <h2>Amenities</h2>
        </div>
      </div>
      <div class="row">
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">🏠</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Property Buying Support</h3>
            <p>Helping you find the right homes for sale in the USA that match your lifestyle and budget.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">💰</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Selling Expertise</h3>
            <p>Professional marketing, pricing strategy, and negotiation to ensure the best value for your property.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">🏘️</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Rental Services</h3>
            <p>Support for rental homes, apartments, and commercial properties for rent near you — whether you’re a tenant or landlord.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">📈</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Real Estate Investment Guidance</h3>
            <p>Identify high-ROI real estate opportunities, with expert advice on market trends and financing strategies.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">🧭</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Local Market Knowledge</h3>
            <p>In-depth understanding of real estate in Central Indiana and access to top properties for sale near you.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">🤝</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Trusted Agent Network</h3>
            <p>Work with experienced real estate agents and brokers near you for transparent and smooth transactions.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">🏢</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">Commercial Real Estate Deals</h3>
            <p>Buy, sell, or lease commercial properties with guidance tailored to your business needs.</p>
          </div>
        </div>
        <div class="services-2 col-lg-6 d-flex w-100">
          <div class="icon d-flex justify-content-center align-items-center">
            <div style="font-size:40px;">📋</div>
          </div>
          <div class="media-body pl-3">
            <h3 class="heading">End-to-End Assistance</h3>
            <p>From paperwork to closing, we handle every detail so you can focus on your next move.</p>
          </div>
        </div>
      </div>
    </div>
  </section>


  @include('footer')
  @include('script')
</body>

</html>
