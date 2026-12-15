<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\contact;
use App\Models\register;
use App\Mail\register_mail;
use Illuminate\Support\Facades\Mail;
use App\Models\property;
use App\Models\blog;
use App\Models\blogdetails;
use App\Models\CountryPage;
use App\Models\CountyPage;



class home extends Controller
{
    private function safePropertyCollection(callable $callback)
    {
        try {
            $items = $callback();
            return $items ?? collect();
        } catch (\Throwable $e) {
            return collect();
        }
    }

    public function home()
    {
        $propertylist = $this->safePropertyCollection(function () {
            return property::orderBy('created_at', 'desc')->get();
        });

        return view('index', ['property' => $propertylist]);
    }

    public function properties()
    {
        $propertylist = $this->safePropertyCollection(function () {
            return property::orderBy('created_at', 'desc')->get();
        });

        return view('properties', ['property' => $propertylist]);
    }

    public function about()
    {
        return view('about');
    }
    public function contact()
    {
        return view('contact');
    }
    public function calculator()
    {
        return view('calculator');
    }
     public function portfolio()
    {
        return view('portfolio');
    }
    public function login()
    {
        return view('login');
    }
    public function register()
    {
        return view('register');
    }
    public function residential()
    {
        $propertylist = $this->safePropertyCollection(function () {
            return property::where('category', 'Resedential')->orderBy('created_at', 'desc')->get();
        });

        return view('residential', ['property' => $propertylist]);
    }

    public function commercial()
    {
        $propertylist = $this->safePropertyCollection(function () {
            return property::where('category', 'Commercial')->orderBy('created_at', 'desc')->get();
        });

        return view('commercial', ['property' => $propertylist]);
    }
    public function blog()
    {
        $blogdata = $this->safePropertyCollection(function () {
            return blog::orderBy('created_at', 'desc')->get();
        });

        return view('blog', ['blogdata' => $blogdata]);
    }
    public function detailblog($id = null)
    {
        $blogdata = $this->safePropertyCollection(function () use ($id) {
            return blog::where('id', $id)->get();
        });

        return view('blogdetails',['blogdata'=>$blogdata]);
    }

    public function buy($id = null)
    {
        try {
            $property = $id ? property::find($id) : null;
        } catch (\Throwable $e) {
            $property = null;
        }

        if (!$property) {
            return redirect()->route('properties');
        }

        return view('buy', ['property' => $property]);
    }

    public function buy1()
    {
        $propertylist = $this->safePropertyCollection(function () {
            return property::orderBy('created_at', 'desc')->get();
        });

        return view('buy1', ['property' => $propertylist]);
    }
    public function sell()
    {
        return view('sell');
    }
    public function rent()
    {
        return view('rent');
    }
    public function invest()
    {
        return view('invest');
    }
    public function johnsonHouses()
    {
        return $this->countyLandingPage('johnson/houses-for-sale-in-johnson');
    }
    public function johnsonLand()
    {
        return $this->countyLandingPage('johnson/land-for-sale-in-johnson');
    }
    public function marionHomes()
    {
        return $this->countyLandingPage('marion/homes-for-sale-in-marion');
    }
    public function marionRealEstate()
    {
        return $this->countyLandingPage('marion/real-estate-in-marion');
    }
    public function howardHomes()
    {
        return $this->countyLandingPage('howard/homes-for-sale-in-howard');
    }
    public function morganHouses()
    {
        return $this->countyLandingPage('morgan/houses-for-sale-in-morgan');
    }
    public function morganProperty()
    {
        return $this->countyLandingPage('morgan/property-for-sale-in-morgan');
    }
    public function hendricksHouses()
    {
        return $this->countyLandingPage('hendricks/houses-for-sale-in-hendricks');
    }
    public function hendricksRealEstate()
    {
        return $this->countyLandingPage('hendricks/real-estate-for-sale-in-hendricks');
    }
    public function putnamHouses()
    {
        return $this->countyLandingPage('putnam/houses-for-sale-in-putnam');
    }
    public function hamiltonHouses()
    {
        return $this->countyLandingPage('hamilton/houses-for-sale-in-hamilton');
    }
    public function hamiltonRealEstate()
    {
        return $this->countyLandingPage('hamilton/real-estate-in-hamilton');
    }
    public function hancockHouses()
    {
        return $this->countyLandingPage('hancock/houses-for-sale-in-hancock');
    }
    public function booneHouses()
    {
        return $this->countyLandingPage('boone/houses-for-sale-in-boone');
    }
    public function booneHomes()
    {
        return $this->booneHouses();
    }
    public function booneCommercial()
    {
        return $this->countyLandingPage('boone/commercial-real-estate-Boone');
    }
    public function indyProperty()
    {
        return $this->marionHomes();
    }
    public function blogNewHomes()
    {
        return redirect()->route('blog');
    }
    public function blogNewHouses()
    {
        return redirect()->route('blog');
    }
    public function contactform(Request $req)
    {
        $contact = new contact();
        $contact->fullname = $req->name ?? $req->fullname;
        $contact->email = $req->email;
        $contact->subject = $req->subject ?? 'New Inquiry / Appointment Request';
        $contact->message = $req->message ?? '';
        $contact->phone = $req->contact ?? $req->phone;
        $contact->save();

        try {
            $adminEmail = env('ADMIN_NOTIFICATION_EMAIL', 'gurvindersingh@whitestagrealty.com');
            $fullName = $contact->fullname;
            $clientEmail = $contact->email;
            $phone = $contact->phone ?? 'N/A';
            $subject = $contact->subject;
            $msgContent = $contact->message;

            $emailBody = "NEW INQUIRY / APPOINTMENT BOOKED\n\n"
                       . "Client Name: {$fullName}\n"
                       . "Email: {$clientEmail}\n"
                       . "Phone: {$phone}\n"
                       . "Subject: {$subject}\n\n"
                       . "Details / Message:\n{$msgContent}\n\n"
                       . "Submitted via: sellwithgurvinder.com";

            Mail::raw($emailBody, function ($message) use ($adminEmail, $subject, $fullName) {
                $message->to($adminEmail)
                        ->subject("NEW BOOKING: {$subject} - {$fullName}");
            });
        } catch (\Exception $e) {
            \Log::error("Mail notification error: " . $e->getMessage());
        }

        return redirect()->back()->with('success', 'Your request has been submitted successfully! We will get back to you shortly.');
    }
    public function registerform(Request $req)
    {
        $register = new register();
        $register->name = $req->name;
        $register->email = $req->email;
        $register->contact = $req->contact;
        $register->city = $req->city;
        $register->password = $req->password;
        $register->usertype="User";
        $register->save();
        $message = "Dear " . $req->name . ", You Have Successfully Register Your Account";
        Mail::to($req->email)->send(new register_mail($message));
        return redirect()->back()->with('success', 'You are Now a Registered Member');
    }
    public function loginform(Request $req)
    {
        $register = new register();
        $email = $req->email;
        $password = $req->password;
        $check = $register->where('email', $email)->where('password', $password)->first();
        
        if (!$check) {
            return redirect()->back()->with('error', 'Invalid email or password.');
        }

        if ($check->usertype == 'admin') {
            session(['user' => $email]);
            return redirect('admin');
        } elseif ($check->usertype == 'Manager') {
            session(['user' => $email]);
            return redirect('manager');
        } else {
            session(['user' => $email]);
            return redirect('user');
        }
    }

    public function sitemap()
    {
        $properties = $this->safePropertyCollection(function () {
            return property::orderBy('updated_at', 'desc')->get();
        });

        $blogs = $this->safePropertyCollection(function () {
            return blog::orderBy('updated_at', 'desc')->get();
        });

        return response()->view('sitemap', [
            'properties' => $properties,
            'blogs' => $blogs,
        ])->header('Content-Type', 'text/xml');
    }

    public function privacyPolicy()
    {
        return view('privacy-policy');
    }

    public function termsOfUse()
    {
        return view('terms-of-use');
    }

    public function countryLandingPage($slug)
    {
        $query = CountryPage::where('slug', $slug);
        
        if (!session()->has('user')) {
            $query->active();
        }

        $page = $query->first();

        if (!$page) {
            abort(404);
        }

        return view('country_landing', ['page' => $page]);
    }

    public function countyLandingPage($slug)
    {
        $cleanSlug = trim(ltrim($slug, '/'));
        
        // 1. Check if request is for the original county slug (e.g. 'johnson')
        try {
            $matchedPage = CountyPage::where('slug', $cleanSlug)
                ->orWhere('slug', $slug)
                ->first();

            if ($matchedPage) {
                // If an assigned redirect URL exists and is different from current slug, 301-redirect to it
                if (!empty($matchedPage->redirect_from) && trim(ltrim($matchedPage->redirect_from, '/')) !== $cleanSlug) {
                    return redirect(url('/' . ltrim($matchedPage->redirect_from, '/')), 301);
                }
                
                if (session()->has('user') || $matchedPage->status) {
                    return view('county_landing', ['page' => $matchedPage]);
                }
            }
        } catch (\Throwable $e) {}

        // 2. Check if request is for an assigned redirect / target SEO URL (e.g. 'johnson/houses-for-sale-in-johnson')
        try {
            $targetPage = CountyPage::where('redirect_from', $cleanSlug)
                ->orWhere('redirect_from', $slug)
                ->orWhere('redirect_from', '/' . $cleanSlug)
                ->first();

            if ($targetPage && (session()->has('user') || $targetPage->status)) {
                return view('county_landing', ['page' => $targetPage]);
            }
        } catch (\Throwable $e) {}

        // 3. Fallback matching by county keyword prefix (e.g. 'johnson' in 'johnson/...')
        $countyKeyword = explode('/', $cleanSlug)[0];
        try {
            $page = CountyPage::where('slug', $countyKeyword)
                ->orWhere('county_name', 'like', '%' . $countyKeyword . '%')
                ->first();

            if ($page) {
                if (!empty($page->redirect_from) && trim(ltrim($page->redirect_from, '/')) !== $cleanSlug) {
                    return redirect(url('/' . ltrim($page->redirect_from, '/')), 301);
                }
                if (session()->has('user') || $page->status) {
                    return view('county_landing', ['page' => $page]);
                }
            }
        } catch (\Throwable $e) {}

        abort(404);
    }
}

