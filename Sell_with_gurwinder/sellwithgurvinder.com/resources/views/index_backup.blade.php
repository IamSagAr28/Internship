<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Real Estate in Indiana - Houses for sale in Indiana</title>
	<meta name="description" content="Expert real estate in Indiana services. Buy, sell, or invest with confidence with Sell With Gurvinder.">
	<meta name="keywords" content="Real estate in indiana, Houses for sale in indiana, Land for sale in indiana, Tiny homes for sale indiana, Sell my house fast indiana, Rent to own homes in indiana, buy a house indiana">
	@include('link')
</head>

<body>
	@include('header')
	<div class="hero-wrap js-fullheight" style="background-image: url('{{ asset('assets/images/image_7.jpg') }}');" data-stellar-background-ratio="0.5">
		<div class="overlay"></div>
		<div class="container">
			<div class="row no-gutters slider-text js-fullheight align-items-center justify-content-start" data-scrollax-parent="true">
				<div class="col-md-7 ftco-animate">
					<span class="subheading">Welcome to Sell With Gurvinder</span>
					<h1 class="mb-4">Real Estate in Indiana – Your Trusted Partner </h1>
					<div class="hero-content">
						<p>Discover exceptional opportunities in Indiana's real estate market with expert guidance, personalized service, and access to premium properties. From first-time homebuyers to seasoned investors, we help you find your ideal property with confidence and ease.</p>
						<a href="{{ url('/contact') }}" class="btn btn-white">Get Started</a>
					</div>
				</div>
			</div>
		</div>
	</div>


	<section class="ftco-section ftco-services">
		<div class="container">
			<div class="row">
				<div class="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
					<div class="d-block services-wrap text-center">
						<img src="{{ asset('assets/images/swg1.jpg') }}" alt="Buy a house Indiana" class="img-fluid mb-3" style="height: 200px; object-fit: cover; width: 100%; border-radius: 8px;">
						<div class="media-body py-4 px-3">
							<h3 class="heading">Buy</h3>
							<p>Looking to buy a house Indiana? We help buyers find the right property based on their requirements. We simplify the search process, ensure transparent communication, and assist with negotiations to secure the best deal.</p>
							<p></p>
							<p><a href="{{ url('buy1') }}" class="btn btn-primary">Buy</a></p>
						</div>
					</div>
				</div>
				<div class="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
					<div class="d-block services-wrap text-center">
						<img src="{{ asset('assets/images/swg2.jpg') }}" alt="Sell my house fast Indiana" class="img-fluid mb-3" style="height: 200px; object-fit: cover; width: 100%; border-radius: 8px;">
						<div class="media-body py-4 px-3">
							<h3 class="heading">Sell</h3>
							<p>Need to sell my house fast Indiana? We use the right strategy, advanced marketing tools, and pricing expertise to ensure you receive maximum value for your property in a competitive market.</p>
							<p></p>
							<p><a href="{{ url('contact') }}" class="btn btn-primary">Sell</a></p>
						</div>
					</div>
				</div>
				<div class="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
					<div class="d-block services-wrap text-center">
						<img src="{{ asset('assets/images/swg4.jpg') }}" alt="Rent to Own Homes in Indiana" class="img-fluid mb-3" style="height: 200px; object-fit: cover; width: 100%; border-radius: 8px;">
						<div class="media-body py-4 px-3">
							<h3 class="heading">Rent</h3>
							<p>Interested in rent to own homes in Indiana? We provide comprehensive support in finding suitable residential properties and guide clients through a clear and structured homeownership process.</p>
							<p></p>
							<p><a href="#" class="btn btn-primary">Rent</a></p>
						</div>
					</div>
				</div>
				<div class="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
					<div class="d-block services-wrap text-center">
						<img src="{{ asset('assets/images/swg3.jpg') }}" alt="Real Estate in Indiana" class="img-fluid mb-3" style="height: 200px; object-fit: cover; width: 100%; border-radius: 8px;">
						<div class="media-body py-4 px-3">
							<h3 class="heading">Invest</h3>
							<p>Looking to invest in real estate in Indiana? We help clients identify profitable opportunities through detailed market analysis, ROI insights, and strategic investment planning to build long-term wealth.</p>
							<p></p>
							<p><a href="{{ url('contact') }}" class="btn btn-primary">Invest</a></p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section bg-light">
		<div class="container-fluid px-md-0">
			<div class="row no-gutters justify-content-center pb-5 mb-3">
				<div class="col-md-7 heading-section text-center ftco-animate">
					<h2>Featured Properties</h2>
				</div>
			</div>
			<div class="row no-gutters">
				<div class="col-lg-12">

					<div class="owl-carousel owl-theme">
						@foreach($property as $p)
						@php
						$pictures = json_decode($p->picture, true);
						$firstImage = isset($pictures[0]) ? 'storage/app/public/' . ltrim($pictures[0], '/') : 'default.jpg';
						@endphp
						<div class="item">
							<div class="room-wrap d-md-flex">
								<a href="{{ url('buy') }}/{{ $p->id }}" class="img" style="background-image: url('{{  asset($firstImage) }}');"></a>
								<div class="half d-flex align-items-center">
									<div class="text p-4 p-xl-5 text-center">
										<h3 class="mb-3"><a href="{{ url('buy') }}/{{ $p->id }}">{{ $p -> title }}</a></h3>
										<ul class="list-accomodation">
											<li><span>Type : </span>{{ $p -> category }}</li>
											<li><span>Location : </span>{{ $p -> location }}</li>
											<li><span>Size : </span>{{ $p -> size }}</li>
											<li><span>Price : </span>{{ $p -> price }}</li>
										</ul>
										<p class="pt-1"><a href="{{ url('buy') }}/{{ $p->id }}" class="btn-custom px-3 py-2">View Property Details <span class="icon-long-arrow-right"></span></a></p>
									</div>
								</div>
							</div>
						</div>
						@endforeach
					</div>
					<a href="{{ url('properties') }}" class="btn btn-primary float-right mt-4">View All</a>
				</div>

			</div>
		</div>
	</section>



	<section class="ftco-section bg-light">
		<div class="container">
			<div class="row no-gutters">
				<div class="col-md-6 wrap-about">
					<div class="img img-2 mb-4 rounded shadow-sm" style="background-image: url('{{ asset('assets/images/swg5.jpg') }}'); height: 750px;">
					</div>
					<h2>Explore Real Estate in Indiana Today</h2>
					<p>Searching for your dream home in real estate in Indiana? Whether you're buying a house, selling property, investing in commercial real estate, or looking for the perfect rental, Sell With Gurvinder provides expert guidance, local market knowledge, and personalized service to make your journey smooth and successful.</p>
					<p>Your perfect property is waiting. Let's buy, sell, rent, or invest — together.</p>
					<p>Reach out today — explore the best houses for sale in Indiana and find your ideal property in Central Indiana with just a conversation.</p>
				</div>
				<div class="col-md-6 wrap-about ftco-animate">
					<div class="heading-section" style="margin-top: -40px;">
						<div class="pl-md-5">
							<h2 class="mb-2 mt-0">What We Offer?</h2>
						<p>Complete real estate in Indiana solutions for buying, selling, renting, and investing.</p>
						</div>
					</div>
					<div class="pl-md-5">
						<p>At <strong>Sell With Gurvinder</strong>, we provide a complete range of real estate services in Indiana — whether you're buying, selling, renting, or investing.</p>
						<div class="row">
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">🏠</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Property Buying Support</h3>
									<p>Expert guidance to buy a house in Indiana and explore the best houses for sale in Indiana.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">💰</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Selling Expertise</h3>
									<p>Strategic marketing and pricing to help you sell my house fast in Indiana at maximum value.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">🏘️</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Rental Services</h3>
									<p>Assistance with rentals and flexible options like rent to own homes in Indiana.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">📈</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Real Estate Investment Guidance</h3>
									<p>Professional advice on land for sale in Indiana and high-return property opportunities.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">🧭</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Local Market Knowledge</h3>
									<p>Deep insights into Real Estate in Indiana to help you make informed decisions.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">🤝</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Trusted Agent Network</h3>
									<p>Work with experienced professionals specializing in Real Estate in Indiana.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">🏢</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">Commercial Real Estate Deals</h3>
									<p>Buy, sell, or lease commercial properties with expert support in Real Estate in Indiana and houses for sale in Indiana.</p>
								</div>
							</div>
							<div class="services-2 col-lg-6 d-flex w-100">
								<div class="icon d-flex justify-content-center align-items-center">
									<div style="font-size:40px;">📋</div>
								</div>
								<div class="media-body pl-3">
									<h3 class="heading">End-to-End Assistance</h3>
									<p>Complete support for every step of your Real Estate in Indiana journey, including buying a house, tiny homes, and land for sale in Indiana.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section bg-light ftco-no-pt ftco-no-pb" style="padding: 40px 0 !important; border-bottom: var(--border-gold);">
		<div class="container">
			<div class="row">
				<div class="col-md-4 mb-4">
					<div class="stat-box">
						<h2 class="counter-value font-weight-bold display-4" style="color: var(--color-accent) !important; font-family: var(--font-heading) !important;" data-target="150+">0+</h2>
						<p class="text-uppercase font-weight-bold" style="color: var(--color-primary-bg) !important; letter-spacing: 1px; font-size: 14px; margin-top: 10px; margin-bottom: 0;">Homes Sold</p>
					</div>
				</div>
				<div class="col-md-4 mb-4">
					<div class="stat-box">
						<h2 class="counter-value font-weight-bold display-4" style="color: var(--color-accent) !important; font-family: var(--font-heading) !important;" data-target="200+">0+</h2>
						<p class="text-uppercase font-weight-bold" style="color: var(--color-primary-bg) !important; letter-spacing: 1px; font-size: 14px; margin-top: 10px; margin-bottom: 0;">Happy Clients</p>
					</div>
				</div>
				<div class="col-md-4 mb-4">
					<div class="stat-box">
						<h2 class="counter-value font-weight-bold display-4" style="color: var(--color-accent) !important; font-family: var(--font-heading) !important;" data-target="10+">0+</h2>
						<p class="text-uppercase font-weight-bold" style="color: var(--color-primary-bg) !important; letter-spacing: 1px; font-size: 14px; margin-top: 10px; margin-bottom: 0;">Years of Experience</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-intro" style="background-image: url('{{ asset('assets/images/swg6.jpg') }}')" data-stellar-background-ratio="0.5">
		<div class="overlay"></div>
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-md-9 text-center">
					<h2>Ready to get started ?</h2>
					<p class="mb-4">Find the Right Property. Make the Right Move. With <strong>Gurvinder Singh</strong> in Indiana.</p>
					<p class="mb-0"> <a href="{{ url('contact') }}" class="btn btn-white px-4 py-3">Contact us</a></p>
				</div>
			</div>
		</div>
	</section>



	<section class="ftco-section bg-light">
		<div class="container">
			<div class="row justify-content-center pb-5 mb-3">
				<div class="col-md-7 heading-section text-center ftco-animate">
					<h2 class="mb-2">Why Choose Us?</h2>
					<p>We provide expert guidance in Real Estate in Indiana, whether you want to buy a house in Indiana, sell your house in Indiana, explore rent to own homes in Indiana, or invest in land for sale in Indiana. Our clients value personalized attention, clear communication, and honest advice to make every transaction smooth and successful.</p>
				</div>
			</div>
			<div class="row">
				<!-- Individual Point Cards -->
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">🔍</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Complete Transparency</h3>
									<p>Clear communication and honest guidance at every step of your journey in Real estate in Indiana.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">📅</div>
									</div>
								</div>
								<div class="point-content">
									<h3>20+ Years of Experience</h3>
									<p>Decades of expertise helping clients find Houses for sale in Indiana and profitable investments.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">📍</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Trusted Local Expertise</h3>
									<p>Deep market knowledge of Real estate in Indiana neighborhoods and pricing trends.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="row mt-4">
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">🏦</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Strong Bank Partnerships</h3>
									<p>Access trusted lenders for smooth approvals when buying Land for sale in Indiana.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">⚡</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Fast & Smooth Closings</h3>
									<p>Streamlined process whether you're purchasing Tiny homes for sale Indiana or larger properties.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">😌</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Stress-Free Process</h3>
									<p>From search to paperwork, every step in Real estate in Indiana is handled smoothly.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="row mt-4">
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">👥</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Client-First Approach</h3>
									<p>Your goals come first—whether you want to buy a house Indiana or invest smartly.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">🤝</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Smart Negotiation Skills</h3>
									<p>Strong negotiation strategies to secure the best deals on Houses for sale in Indiana.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div class="col-md-4 d-flex align-items-stretch ftco-animate">
					<div class="why-choose-card">
						<div class="card-content">
							<div class="point-item">
								<div class="icon-container">
									<div class="icon-wrapper">
										<div class="icon">📊</div>
									</div>
								</div>
								<div class="point-content">
									<h3>Market Insights & Analytics</h3>
									<p>Data-driven approach to Real estate in Indiana with comprehensive market analysis.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			</div>
		</div>
	</section>

	<section class="ftco-section testimony-section bg-light">
		<div class="container">
			<div class="row justify-content-center pb-5 mb-3">
				<div class="col-md-7 heading-section text-center ftco-animate">
					<h2 class="mb-2">Happy Clients & Feedbacks</h2>
				</div>
			</div>
			<div class="row ftco-animate">
				<div class="col-md-12">
					<div class="carousel-testimony owl-carousel">
						<div class="item">
							<div class="testimony-wrap d-flex">
								<div class="user-img" style="background-image: url('{{ asset('assets/images/person_1.jpg') }}')">
								</div>
								<div class="text pl-4">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
									<p>"I successfully found the perfect plot thanks to land for sale in Indiana listings. The process was smooth, transparent, and exactly what I needed."</p>
									<p class="name">Racky Henderson</p>
									<span class="position">Investor</span>
								</div>
							</div>
						</div>
						<div class="item">
							<div class="testimony-wrap d-flex">
								<div class="user-img" style="background-image: url('{{ asset('assets/images/person_2.jpg') }}')">
								</div>
								<div class="text pl-4">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
									<p>"I needed to sell my house fast in Indiana, and the guidance I received made it effortless. The property sold quickly at the best price!"</p>
									<p class="name">Henry Dee</p>
									<span class="position">Homeowner</span>
								</div>
							</div>
						</div>
						<div class="item">
							<div class="testimony-wrap d-flex">
								<div class="user-img" style="background-image: url('{{ asset('assets/images/person_3.jpg') }}')">
								</div>
								<div class="text pl-4">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
									<p>"Professional service with deep local knowledge. They helped me navigate the entire buying process with ease and confidence."</p>
									<p class="name">Mark Johnson</p>
									<span class="position">Buyer</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
		<div class="container">
			<div class="faq-section">
				<div class="row justify-content-center pb-5 mb-3">
					<div class="col-md-8 heading-section text-center ftco-animate">
						<h2 class="mb-2">FAQs</h2>
					</div>
				</div>
				<div class="row justify-content-center">
					<div class="col-md-10">
						<div class="accordion" id="faqAccordion">
							<div class="card">
								<div class="card-header" id="faq1">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left" type="button" data-toggle="collapse" data-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
											What should I know about real estate in Indiana?
										</button>
									</h2>
								</div>
								<div id="collapse1" class="collapse show" aria-labelledby="faq1" data-parent="#faqAccordion">
									<div class="card-body">
										Real estate in Indiana offers affordable homes, steady growth, and options for buyers, renters, and investors.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq2">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
											Where can I find houses for sale in Indiana?
										</button>
									</h2>
								</div>
								<div id="collapse2" class="collapse" aria-labelledby="faq2" data-parent="#faqAccordion">
									<div class="card-body">
										Houses for sale in Indiana are listed on MLS platforms, real estate websites, and through local agents.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq3">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
											Is land for sale in Indiana a good investment?
										</button>
									</h2>
								</div>
								<div id="collapse3" class="collapse" aria-labelledby="faq3" data-parent="#faqAccordion">
									<div class="card-body">
										Land for sale in Indiana can offer long-term value for farming, building, or future resale.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq4">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
											Are tiny homes for sale in Indiana available?
										</button>
									</h2>
								</div>
								<div id="collapse4" class="collapse" aria-labelledby="faq4" data-parent="#faqAccordion">
									<div class="card-body">
										Tiny homes for sale in Indiana are available, but zoning laws vary by city and county.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq5">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
											How can I sell my house fast in Indiana?
										</button>
									</h2>
								</div>
								<div id="collapse5" class="collapse" aria-labelledby="faq5" data-parent="#faqAccordion">
									<div class="card-body">
										To sell my house fast in Indiana, price it right, market well, and work with an experienced agent.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq6">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse6" aria-expanded="false" aria-controls="collapse6">
											What are rent to own homes in Indiana?
										</button>
									</h2>
								</div>
								<div id="collapse6" class="collapse" aria-labelledby="faq6" data-parent="#faqAccordion">
									<div class="card-body">
										Rent to own homes in Indiana let you rent now and buy later under agreed terms.
									</div>
								</div>
							</div>
							<div class="card">
								<div class="card-header" id="faq7">
									<h2 class="mb-0">
										<button class="btn btn-link btn-block text-left collapsed" type="button" data-toggle="collapse" data-target="#collapse7" aria-expanded="false" aria-controls="collapse7">
											What steps are involved to buy a house in Indiana?
										</button>
									</h2>
								</div>
								<div id="collapse7" class="collapse" aria-labelledby="faq7" data-parent="#faqAccordion">
									<div class="card-body">
										To buy a house in Indiana, get pre-approved, find a home, make an offer, inspect, and close.
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	@include('footer')

	@include('script')
	<script>
		$(document).ready(function() {
			// Featured Properties Carousel
			$(".owl-carousel").owlCarousel({
				loop: true,
				margin: 15,
				nav: true,
				dots: false,
				autoplay: true,
				autoplayTimeout: 3000,
				autoplayHoverPause: true,
				responsive: {
					0: {
						items: 1
					},
					600: {
						items: 1
					},
					1000: {
						items: 2
					}
				}
			});

			// Testimonials Slider (show one at a time)
			$(".testimonial-slider .owl-carousel").owlCarousel({
				loop: true,
				margin: 20,
				nav: true,
				dots: true,
				autoplay: true,
				autoplayTimeout: 5000,
				autoplayHoverPause: true,
				responsive: {
					0: {
						items: 1
					},
					600: {
						items: 1
					},
					1000: {
						items: 1
					}
				}
			});

			// Testimonial Section Carousel with Navigation
			$(".carousel-testimony").owlCarousel({
				loop: true,
				margin: 30,
				nav: true,
				dots: false,
				autoplay: true,
				autoplayTimeout: 6000,
				autoplayHoverPause: true,
				responsive: {
					0: {
						items: 1
					},
					600: {
						items: 1
					},
					1000: {
						items: 1
					}
				}
			});
		});
	</script>
<script async src='https://d2mpatx37cqexb.cloudfront.net/delightchat-whatsapp-widget/embeds/embed.min.js'></script>
<script>
  var wa_btnSetting = {
    "btnColor": "#16BE45",
    "ctaText": "WhatsApp Us",
    "cornerRadius": 40,
    "marginBottom": 20,
    "marginLeft": 20,
    "marginRight": 20,
    "btnPosition": "right",
    "whatsAppNumber": "13178326775",  // ✅ PUT YOUR NUMBER HERE
    "welcomeMessage": "Hi! I just visited your website and would like to know more about your properties. Can you help me with the available options?",
    "zIndex": 999999,
    "btnColorScheme": "light"
  };
  window.onload = () => {
    _waEmbed(wa_btnSetting);
  };
</script>

      
</body>

</html>
