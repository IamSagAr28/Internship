<?php

namespace App\Http\Controllers;

use App\Models\register;
use Illuminate\Http\Request;
use App\Models\category;
use App\Models\property;
use App\Models\blog;
use App\Models\blogdetails;
use App\Models\gallery;
use App\Models\contact;
use App\Models\customer;
use App\Models\CountryPage;
use App\Models\CountyPage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Schema\Blueprint;

class admin extends Controller
{
    public function admin()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            
            // Retrieve actual database counts
            $propertiesCount = property::count();
            $categoriesCount = category::count();
            $usersCount = register::count();
            $enquiriesCount = contact::count();
            
            return view('admin.dashboard', [
                'data' => $data,
                'propertiesCount' => $propertiesCount,
                'categoriesCount' => $categoriesCount,
                'usersCount' => $usersCount,
                'enquiriesCount' => $enquiriesCount
            ]);
        } else {
            return redirect('login');
        }
    }
    public function category()
    {
        if (session()->has('user')) {
            $register = new register();
            $category = new category();
            $email = session('user');
            $categorylist = $category->all();
            $data = $register->where('email', $email)->first();
            return view('admin.category', ['data' => $data, 'category' => $categorylist]);
        } else {
            return redirect('login');
        }
    }
    public function addcategory(Request $request)
    {
        $category = new category();
        $category->categoryName = $request->categoryname;
        $category->save();
        return redirect()->back()->with('success', 'Category Successfully Added');
    }
    public function property()
    {
        if (session()->has('user')) {
            $register = new register();
            $category = new category();
            $property = new property();
            $email = session('user');
            $categorylist = $category->all();
            $propertylist = $property->all();
            $data = $register->where('email', $email)->first();
            return view('admin.property', ['data' => $data, 'category' => $categorylist, 'property' => $propertylist]);
        } else {
            return redirect('login');
        }
    }
    public function addproperty(Request $request)
    {
        $request->validate([
            'property_name' => 'required|string|max:255',
            'category' => 'required',
            'picture' => 'nullable',
            'picture.*' => 'image|mimes:jpeg,png,jpg,gif,webp|max:5120' // Multiple images validation
        ]);

        // 2. Data Preparation (Except token and files)
        $data = $request->except(['_token', 'picture', 'zip_code']);

        // Zip Code mapping
        if ($request->has('zip_code')) {
            $data['zip'] = $request->zip_code;
        }

        // 3. Handling Multiple Image Uploads
        if ($request->hasFile('picture')) {
            $imageNames = [];
            foreach ($request->file('picture') as $image) {
                if ($image && $image->isValid()) {
                    $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                    $image->move(public_path('uploads/properties'), $name);
                    $imageNames[] = $name;
                }
            }

            $data['picture'] = json_encode($imageNames);
        }


        property::create($data);

        return redirect()->back()->with('success', 'Property Added Successfully!');
    }

    public function deleteproperty($id)
    {
        if (!session()->has('user')) return redirect('login');
        $prop = property::findOrFail($id);
        // Delete images from disk
        $pictures = json_decode($prop->picture, true) ?? [];
        foreach ($pictures as $pic) {
            $path = public_path('uploads/properties/' . $pic);
            if (file_exists($path)) @unlink($path);
        }
        $prop->delete();
        return redirect()->back()->with('success', 'Property Deleted Successfully!');
    }

    public function saveOrUpdateProperty(Request $request)
    {
        if ($request->has('id') && $request->filled('id')) {
            return $this->updateproperty($request, $request->input('id'));
        }
        return $this->addproperty($request);
    }

    public function updateproperty(Request $request, $id = null)
    {
        if (!session()->has('user')) return redirect('login');
        if ($request->isMethod('get')) {
            return redirect('property');
        }

        $propId = $id ?: $request->input('id');
        if (!$propId) {
            return redirect()->back()->with('error', 'Property ID is missing.');
        }

        $prop = property::findOrFail($propId);
        $data = $request->except(['_token', 'picture', 'zip_code', 'id', 'remove_pictures']);
        if ($request->has('zip_code')) {
            $data['zip'] = $request->zip_code;
        }

        $imageNames = json_decode($prop->picture, true) ?? [];

        // Remove any checked existing images
        if ($request->has('remove_pictures') && is_array($request->remove_pictures)) {
            foreach ($request->remove_pictures as $remPic) {
                $remPic = basename($remPic);
                $imageNames = array_values(array_filter($imageNames, fn($p) => $p !== $remPic));
                $remPath = public_path('uploads/properties/' . $remPic);
                if (file_exists($remPath)) @unlink($remPath);
            }
            $data['picture'] = json_encode($imageNames);
        }

        if ($request->hasFile('picture')) {
            $request->validate([
                'picture.*' => 'image|mimes:jpeg,png,jpg,gif,webp|max:5120'
            ]);
            foreach ($request->file('picture') as $image) {
                if ($image && $image->isValid()) {
                    $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                    $image->move(public_path('uploads/properties'), $name);
                    $imageNames[] = $name;
                }
            }
            $data['picture'] = json_encode($imageNames);
        }
        $prop->update($data);
        return redirect()->back()->with('success', 'Property Updated Successfully!');
    }
    public function registeredusers()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            $data1 = $register->where('usertype', 'user')->get();
            return view('admin.registeredusers', ['data' => $data, 'data1' => $data1]);
        } else {
            return redirect('login');
        }
    }
    public function blogs()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            return view('admin.blog', ['data' => $data]);
        } else {
            return redirect('login');
        }
    }
    public function viewblog()
    {
        if (session()->has('user')) {
            $register = new register();
            $blog = new blog();
            $email = session('user');
            $blogdata = $blog->all();
            $data = $register->where('email', $email)->first();
            return view('admin.viewblog', ['data' => $data, 'blog' => $blogdata]);
        } else {
            return redirect('login');
        }
    }
    public function addblog(Request $request)
    {

        $blog = new blog();
        $blog->blogtitle = $request->blogtitle;
        $blog->blogstatus = $request->blogstatus;
        $image = $request->file('coverimage');
        if ($image && $image->isValid()) {
            $imagename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('uploads/blog'), $imagename);
            $blog->coverimage = 'blog/' . $imagename;
        } else {
            $blog->coverimage = '';
        }

        $blog->blogdiscription = $request->blogdiscription ?? '';
        $blog->metatitle = $request->metatitle ?? '';
        $blog->metadiscription = $request->metadiscription ?? '';
        $blog->url = $request->url ?? '';

        $blog->save();

        return redirect()->back()->with('success', 'Blog Created Successfully');
    }
    public function blogdetails($id = null)
    {
        if (session()->has('user')) {
            $register = new register();
            $blogdetails = new blogdetails();
            $blog = new blog();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            $blogdata = $blog->where('id', $id)->get();


            return view('admin.blogdetails', ['data' => $data, 'blogdata' => $blogdata]);
        } else {
            return redirect('login');
        }
    }
    public function gallery()
    {
        if (session()->has('user')) {
            $register = new register();
            $gallery = new gallery();
            $gallerydata = $gallery->all();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            return view('admin.gallery', ['data' => $data, 'gallery' => $gallerydata]);
        } else {
            return redirect('login');
        }
    }
    public function galleryform(Request $request)
    {
        $gallery = new gallery();
        $gallery->name = $request->name;
        $galleryimage = $request->file('pic');
        if ($galleryimage && $galleryimage->isValid()) {
            $imagename = time() . '_' . uniqid() . '.' . $galleryimage->getClientOriginalExtension();
            $galleryimage->move(public_path('uploads/gallery'), $imagename);
            $gallery->pic = 'gallery/' . $imagename;
        } else {
            $gallery->pic = '';
        }
        $gallery->save();
        return redirect()->back()->with('success', 'Gallery Succesfully Added');
    }
    public function changepassword()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            return view('admin.change-password', ['data' => $data]);
        } else {
            return redirect('login');
        }
    }
    public function changepasswordform(Request $request)
    {
        $register = new register();
        $email = $request->email;
        $oldpassword = $request->current_password;
        $newpassword = $request->new_password;
        $confirmpassword = $request->confirm_password;
        if ($newpassword == $confirmpassword) {
            $data = $register->where('email', $email)->first();
            if ($data->password == $oldpassword) {
                $register->where('email', $email)->update(['password' => $newpassword]);
                return redirect()->back()->with('success', 'Password Successfully Updated');
            }
            return redirect()->back()->with('success', 'Invalid Data');
        }
        return redirect()->back()->with('success', 'Confirm Password should Match with new Password');
    }
    public function enquiry()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            $contact = contact::orderBy('id', 'desc')->get();
            return view('admin.enquiry', ['data' => $data, 'contact' => $contact]);
        } else {
            return redirect('login');
        }
    }

    public function add_enquiry(Request $req)
    {
        if (session()->has('user')) {
            $contact = new contact();
            $contact->fullname = $req->fullname;
            $contact->email = $req->email;
            $contact->phone = $req->phone;
            $contact->subject = $req->subject ?? 'General Inquiry';
            $contact->message = $req->message ?? '';
            $contact->save();
            return redirect()->back()->with('success', 'Enquiry created successfully');
        } else {
            return redirect('login');
        }
    }

    public function update_enquiry(Request $req)
    {
        if (session()->has('user')) {
            $contact = contact::find($req->id);
            if ($contact) {
                $contact->fullname = $req->fullname;
                $contact->email = $req->email;
                $contact->phone = $req->phone;
                $contact->subject = $req->subject;
                $contact->message = $req->message;
                $contact->save();
                return redirect()->back()->with('success', 'Enquiry updated successfully');
            }
            return redirect()->back()->with('error', 'Enquiry not found');
        } else {
            return redirect('login');
        }
    }

    public function delete_enquiry($id)
    {
        if (session()->has('user')) {
            $contact = contact::find($id);
            if ($contact) {
                $contact->delete();
                return redirect()->back()->with('success', 'Enquiry deleted successfully');
            }
            return redirect()->back()->with('error', 'Enquiry not found');
        } else {
            return redirect('login');
        }
    }
    public function view_customer()
    {
        if (session()->has('user')) {
            $register = new register();
            $customer = new customer();
            $email = session('user');
            $customerlist = $customer->all();
            $data = $register->where('email', $email)->first();
            return view('admin.view_customer', ['data' => $data, 'customer' => $customerlist]);
        } else {
            return redirect('login');
        }
    }
    public function customer_information($id = null)
    {
        if (session()->has('user')) {
            $register = new register();
            $customer = new customer();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            $customerdata = $customer->where('id', $id)->first();
            return view('admin.customer_information', ['data' => $data, 'customerdata' => $customerdata]);
        } else {
            return redirect('login');
        }
    }
    public function add_customer(Request $request)
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();

            if ($request->isMethod('post')) {
                $validatedData = $request->validate([
                    'name' => 'required|string|max:255',
                    'email' => 'nullable|email',
                    'role' => 'required',
                    // Add other validation rules as needed
                ]);
                $data = $request->all();
                if ($request->has('zip_code')) {
                    $data['zip'] = $request->zip_code;
                }
                $customer = customer::create($data);
                return redirect()->back()->with('success', 'Customer Successfully Added');
            }

            return view('admin.create_customer', ['data' => $data]);
        } else {
            return redirect('login');
        }
    }
    public function edit_customer_information(Request $request, $id = null)
    {
        if (session()->has('user')) {
            $register = new register();
            $customer = new customer();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            if ($request->isMethod('post')) {
                $validatedData = $request->validate([
                    'name' => 'required|string|max:255',
                    'email' => 'nullable|email',
                    'role' => 'required',
                    // Add other validation rules as needed
                ]);
                $requestData = $request->except(['_token']);
                if ($request->has('zip_code')) {
                    $requestData['zip_code'] = $request->zip_code;
                }
                $customer->where('id', $id)->update($requestData);
                return redirect()->back()->with('success', 'Customer Successfully Updated');
            }
            return view('admin.edit_customer_information', ['data' => $data, 'customerdata' => $customer->where('id', $id)->first()]);
        } else {
            return redirect('login');
        }
    }
    public function delete_customer($id)
    {
        $customer = new customer();
        $customer->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Customer Deleted Successfully');
    }
    public function add_staff(Request $request)
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();

            if ($request->isMethod('post')) {
                $validatedData = $request->validate([
                    'name' => 'required|string|max:255',
                    'email' => 'nullable|email',
                    'contact' => 'required',
                    'city' => 'required',
                    'password' => 'required',
                    // Add other validation rules as needed
                ]);
                $data = $request->all();

                $customer = register::create($data);
                return redirect()->back()->with('success', 'Customer Successfully Added');
            }

            return view('admin.add_staff', ['data' => $data]);
        } else {
            return redirect('login');
        }
    }
    public function view_staff()
    {
        if (session()->has('user')) {
            $register = new register();
            $customer = new customer();
            $email = session('user');
            // show data where user type is not admin
            $staff = $register->where('usertype', '!=', 'admin')->get();
            $data = $register->where('email', $email)->first();
            return view('admin.view_staff', ['data' => $data, 'staff' => $staff]);
        } else {
            return redirect('login');
        }
    }
    public function delete_staff($id)
    {
        $register = new register();
        $register->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Staff Deleted Successfully');
    }

    public function logout()
    {
        session()->flush();
        return redirect('login');
    }

    public function countryPagesList()
    {
        if (!session()->has('user')) return redirect('login');
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        $countryPages = CountryPage::orderBy('created_at', 'desc')->get();
        return view('admin.country_pages_list', ['data' => $data, 'countryPages' => $countryPages]);
    }

    public function createCountryPage()
    {
        if (!session()->has('user')) return redirect('login');
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        return view('admin.country_pages_form', ['data' => $data, 'countryPage' => null]);
    }

    public function storeCountryPage(Request $request)
    {
        if (!session()->has('user')) return redirect('login');
        
        $request->validate([
            'country_name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:country_pages,slug',
            'hero_bg_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096'
        ]);

        $input = $request->except(['_token', 'hero_bg_image']);
        $input['slug'] = Str::slug($request->slug ?: $request->country_name);

        if ($request->hasFile('hero_bg_image')) {
            $image = $request->file('hero_bg_image');
            $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('uploads/countries'), $name);
            $input['hero_bg_image'] = $name;
        }

        $input['strip_items'] = $request->input('strip_items', []);
        $input['area_cards'] = $request->input('area_cards', []);
        $input['services_list'] = $request->input('services_list', []);
        $input['why_badges'] = array_values(array_filter($request->input('why_badges', [])));
        $input['why_points'] = $request->input('why_points', []);
        $input['faqs_list'] = $request->input('faqs_list', []);
        $input['status'] = $request->has('status') ? (bool)$request->status : true;

        CountryPage::create($input);

        return redirect('admin/country-pages')->with('success', 'Country Landing Page Created Successfully!');
    }

    public function editCountryPage($id)
    {
        if (!session()->has('user')) return redirect('login');
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        $countryPage = CountryPage::findOrFail($id);
        return view('admin.country_pages_form', ['data' => $data, 'countryPage' => $countryPage]);
    }

    public function updateCountryPage(Request $request, $id)
    {
        if (!session()->has('user')) return redirect('login');
        $countryPage = CountryPage::findOrFail($id);

        $request->validate([
            'country_name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:country_pages,slug,' . $id,
            'hero_bg_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096'
        ]);

        $input = $request->except(['_token', 'hero_bg_image']);
        $input['slug'] = Str::slug($request->slug);

        if ($request->hasFile('hero_bg_image')) {
            if ($countryPage->hero_bg_image && file_exists(public_path('uploads/countries/' . $countryPage->hero_bg_image))) {
                @unlink(public_path('uploads/countries/' . $countryPage->hero_bg_image));
            }
            $image = $request->file('hero_bg_image');
            $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('uploads/countries'), $name);
            $input['hero_bg_image'] = $name;
        }

        $input['strip_items'] = $request->input('strip_items', []);
        $input['area_cards'] = $request->input('area_cards', []);
        $input['services_list'] = $request->input('services_list', []);
        $input['why_badges'] = array_values(array_filter($request->input('why_badges', [])));
        $input['why_points'] = $request->input('why_points', []);
        $input['faqs_list'] = $request->input('faqs_list', []);
        $input['status'] = $request->has('status') ? (bool)$request->status : false;

        $countryPage->update($input);

        return redirect('admin/country-pages')->with('success', 'Country Landing Page Updated Successfully!');
    }

    public function toggleCountryPageStatus($id)
    {
        if (!session()->has('user')) return redirect('login');
        $countryPage = CountryPage::findOrFail($id);
        $countryPage->status = !$countryPage->status;
        $countryPage->save();
        return redirect()->back()->with('success', 'Page Status Updated Successfully!');
    }

    public function deleteCountryPage($id)
    {
        if (!session()->has('user')) return redirect('login');
        $countryPage = CountryPage::findOrFail($id);
        if ($countryPage->hero_bg_image && file_exists(public_path('uploads/countries/' . $countryPage->hero_bg_image))) {
            @unlink(public_path('uploads/countries/' . $countryPage->hero_bg_image));
        }
        $countryPage->delete();
        return redirect()->back()->with('success', 'Country Landing Page Deleted Successfully!');
    }

    /**
     * Auto-heals the county_pages table schema if any columns or settings are missing on shared hosting/cPanel.
     */
    protected function autoHealCountyTable()
    {
        try {
            if (!Schema::hasTable('county_pages')) {
                return;
            }

            // 1. Ensure 'redirect_from' column exists
            if (!Schema::hasColumn('county_pages', 'redirect_from')) {
                Schema::table('county_pages', function (Blueprint $table) {
                    $table->string('redirect_from')->nullable()->after('slug');
                });
            }

            // Auto-assign default SEO target redirect URLs if currently empty
            $defaultRedirects = [
                'johnson' => 'johnson/houses-for-sale-in-johnson',
                'marion' => 'marion/homes-for-sale-in-marion',
                'howard' => 'howard/homes-for-sale-in-howard',
                'morgan' => 'morgan/houses-for-sale-in-morgan',
                'hendricks' => 'hendricks/houses-for-sale-in-hendricks',
                'putnam' => 'putnam/houses-for-sale-in-putnam',
                'hamilton' => 'hamilton/houses-for-sale-in-hamilton',
                'hancock' => 'hancock/houses-for-sale-in-hancock',
                'boone' => 'boone/houses-for-sale-in-boone',
            ];
            foreach ($defaultRedirects as $slug => $redirectUrl) {
                CountyPage::where('slug', $slug)
                    ->where(function($q) {
                        $q->whereNull('redirect_from')->orWhere('redirect_from', '');
                    })
                    ->update(['redirect_from' => $redirectUrl]);
            }

            // 2. Ensure utf8mb4 collation to support emojis in badge_emoji
            try {
                DB::statement("ALTER TABLE `county_pages` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            } catch (\Throwable $e) {
                // Table alter might be restricted on some environments; safe to ignore
            }
        } catch (\Throwable $e) {
            \Log::warning('autoHealCountyTable warning: ' . $e->getMessage());
        }
    }

    public function countyPagesList()
    {
        if (!session()->has('user')) return redirect('login');
        $this->autoHealCountyTable();
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        $countyPages = CountyPage::orderBy('id', 'asc')->get();
        return view('admin.county_pages_list', ['data' => $data, 'countyPages' => $countyPages]);
    }

    public function createCountyPage()
    {
        if (!session()->has('user')) return redirect('login');
        $this->autoHealCountyTable();
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        return view('admin.county_pages_form', ['data' => $data, 'countyPage' => null]);
    }

    public function storeCountyPage(Request $request)
    {
        if (!session()->has('user')) return redirect('login');

        $this->autoHealCountyTable();

        try {
            // Clean slug & redirect_from before validation
            $rawSlug = $request->slug ? ltrim(trim($request->slug), '/') : Str::slug($request->county_name);
            $cleanRedirectFrom = $request->redirect_from ? ltrim(trim($request->redirect_from), '/') : null;
            $request->merge([
                'slug' => $rawSlug,
                'redirect_from' => $cleanRedirectFrom
            ]);

            $request->validate([
                'county_name' => 'required|string|max:255',
                'slug' => 'required|string|max:255|unique:county_pages,slug',
                'hero_bg_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096'
            ]);

            $input = $request->except(['_token', 'hero_bg_image']);
            $input['slug'] = $rawSlug;
            $input['redirect_from'] = $cleanRedirectFrom;

            if ($request->hasFile('hero_bg_image')) {
                $image = $request->file('hero_bg_image');
                $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $image->move(public_path('uploads/counties'), $name);
                $input['hero_bg_image'] = $name;
            }

            $input['strip_items'] = $request->input('strip_items', []);
            $input['area_cards'] = $request->input('area_cards', []);
            $input['services_list'] = $request->input('services_list', []);
            $input['why_badges'] = array_values(array_filter($request->input('why_badges', [])));
            $input['why_points'] = $request->input('why_points', []);
            $input['faqs_list'] = $request->input('faqs_list', []);
            $input['status'] = $request->has('status') ? (bool)$request->status : true;

            // MySQL strict mode length guards to prevent 1406 "Data too long" errors
            $stringLimits = [
                'badge_num' => 20,
                'badge_emoji' => 20,
                'badge_text' => 255,
                'title' => 255,
                'meta_title' => 255,
                'hero_tag' => 255,
                'hero_title' => 255,
                'stat1_num' => 50,
                'stat1_lbl' => 100,
                'stat2_num' => 50,
                'stat2_lbl' => 100,
                'stat3_num' => 50,
                'stat3_lbl' => 100,
                'stat4_num' => 50,
                'stat4_lbl' => 100,
                'about_eyebrow' => 255,
                'about_h2' => 255,
                'card_focus' => 255,
                'card_coverage' => 255,
                'card_cities' => 255,
                'agent_license' => 255,
                'agent_response' => 255,
                'services_eyebrow' => 255,
                'services_h2' => 255,
                'why_eyebrow' => 255,
                'why_h2' => 255,
                'cta_eyebrow' => 255,
                'cta_h2' => 255,
            ];
            foreach ($stringLimits as $col => $limit) {
                if (isset($input[$col]) && is_string($input[$col])) {
                    $input[$col] = mb_substr($input[$col], 0, $limit);
                }
            }

            // Column filtering: only pass columns that exist in the database table
            $existingColumns = Schema::getColumnListing('county_pages');
            if (!empty($existingColumns)) {
                $input = array_intersect_key($input, array_flip($existingColumns));
            }

            CountyPage::create($input);

            return redirect('admin/county-pages')->with('success', 'County Landing Page Created Successfully!');
        } catch (\Illuminate\Validation\ValidationException $ve) {
            throw $ve;
        } catch (\Throwable $e) {
            \Log::error('Create County Page Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return redirect()->back()
                ->withInput()
                ->with('error', 'Error creating county page: ' . $e->getMessage());
        }
    }

    public function editCountyPage($id)
    {
        if (!session()->has('user')) return redirect('login');
        $this->autoHealCountyTable();
        $register = new register();
        $email = session('user');
        $data = $register->where('email', $email)->first();
        $countyPage = CountyPage::findOrFail($id);
        return view('admin.county_pages_form', ['data' => $data, 'countyPage' => $countyPage]);
    }

    public function updateCountyPage(Request $request, $id)
    {
        if (!session()->has('user')) return redirect('login');

        $this->autoHealCountyTable();

        try {
            $countyPage = CountyPage::findOrFail($id);

            // Clean slug & redirect_from before validation
            $rawSlug = ltrim(trim($request->slug), '/');
            $cleanRedirectFrom = $request->redirect_from ? ltrim(trim($request->redirect_from), '/') : null;
            $request->merge([
                'slug' => $rawSlug,
                'redirect_from' => $cleanRedirectFrom
            ]);

            $request->validate([
                'county_name' => 'required|string|max:255',
                'slug' => 'required|string|max:255|unique:county_pages,slug,' . $id,
                'hero_bg_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096'
            ]);

            $input = $request->except(['_token', 'hero_bg_image']);
            $input['slug'] = $rawSlug;
            $input['redirect_from'] = $cleanRedirectFrom;

            if ($request->hasFile('hero_bg_image')) {
                if ($countyPage->hero_bg_image && file_exists(public_path('uploads/counties/' . $countyPage->hero_bg_image))) {
                    @unlink(public_path('uploads/counties/' . $countyPage->hero_bg_image));
                }
                $image = $request->file('hero_bg_image');
                $name = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $image->move(public_path('uploads/counties'), $name);
                $input['hero_bg_image'] = $name;
            }

            $input['strip_items'] = $request->input('strip_items', []);
            $input['area_cards'] = $request->input('area_cards', []);
            $input['services_list'] = $request->input('services_list', []);
            $input['why_badges'] = array_values(array_filter($request->input('why_badges', [])));
            $input['why_points'] = $request->input('why_points', []);
            $input['faqs_list'] = $request->input('faqs_list', []);
            $input['status'] = $request->has('status') ? (bool)$request->status : false;

            // MySQL strict mode length guards to prevent 1406 "Data too long" errors
            $stringLimits = [
                'badge_num' => 20,
                'badge_emoji' => 20,
                'badge_text' => 255,
                'title' => 255,
                'meta_title' => 255,
                'hero_tag' => 255,
                'hero_title' => 255,
                'stat1_num' => 50,
                'stat1_lbl' => 100,
                'stat2_num' => 50,
                'stat2_lbl' => 100,
                'stat3_num' => 50,
                'stat3_lbl' => 100,
                'stat4_num' => 50,
                'stat4_lbl' => 100,
                'about_eyebrow' => 255,
                'about_h2' => 255,
                'card_focus' => 255,
                'card_coverage' => 255,
                'card_cities' => 255,
                'agent_license' => 255,
                'agent_response' => 255,
                'services_eyebrow' => 255,
                'services_h2' => 255,
                'why_eyebrow' => 255,
                'why_h2' => 255,
                'cta_eyebrow' => 255,
                'cta_h2' => 255,
            ];
            foreach ($stringLimits as $col => $limit) {
                if (isset($input[$col]) && is_string($input[$col])) {
                    $input[$col] = mb_substr($input[$col], 0, $limit);
                }
            }

            // Column filtering: only pass columns that exist in the database table
            $existingColumns = Schema::getColumnListing('county_pages');
            if (!empty($existingColumns)) {
                $input = array_intersect_key($input, array_flip($existingColumns));
            }

            $countyPage->update($input);

            return redirect('admin/county-pages')->with('success', 'County Landing Page Updated Successfully!');
        } catch (\Illuminate\Validation\ValidationException $ve) {
            throw $ve;
        } catch (\Throwable $e) {
            \Log::error('Update County Page Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return redirect()->back()
                ->withInput()
                ->with('error', 'Error updating county page: ' . $e->getMessage());
        }
    }

    public function repairCountyPages()
    {
        if (!session()->has('user')) return redirect('login');

        $messages = [];
        try {
            if (!Schema::hasTable('county_pages')) {
                return redirect('admin/county-pages')->with('error', 'Table "county_pages" was not found in the database. Please run migrations.');
            }

            if (!Schema::hasColumn('county_pages', 'redirect_from')) {
                Schema::table('county_pages', function (Blueprint $table) {
                    $table->string('redirect_from')->nullable()->after('slug');
                });
                $messages[] = 'Added missing column: redirect_from';
            } else {
                $messages[] = 'Column redirect_from is present';
            }

            try {
                DB::statement("ALTER TABLE `county_pages` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
                $messages[] = 'Collation set to utf8mb4_unicode_ci';
            } catch (\Throwable $e) {}

            $defaultRedirects = [
                'johnson' => 'johnson/houses-for-sale-in-johnson',
                'marion' => 'marion/homes-for-sale-in-marion',
                'howard' => 'howard/homes-for-sale-in-howard',
                'morgan' => 'morgan/houses-for-sale-in-morgan',
                'hendricks' => 'hendricks/houses-for-sale-in-hendricks',
                'putnam' => 'putnam/houses-for-sale-in-putnam',
                'hamilton' => 'hamilton/houses-for-sale-in-hamilton',
                'hancock' => 'hancock/houses-for-sale-in-hancock',
                'boone' => 'boone/houses-for-sale-in-boone',
            ];
            $assignedCount = 0;
            foreach ($defaultRedirects as $slug => $redirectUrl) {
                $affected = CountyPage::where('slug', $slug)
                    ->where(function($q) {
                        $q->whereNull('redirect_from')->orWhere('redirect_from', '');
                    })
                    ->update(['redirect_from' => $redirectUrl]);
                if ($affected) {
                    $assignedCount += $affected;
                }
            }
            if ($assignedCount > 0) {
                $messages[] = "Assigned official SEO redirect URLs for {$assignedCount} counties";
            } else {
                $messages[] = 'SEO redirect URLs verified';
            }

            try {
                \Artisan::call('view:clear');
                \Artisan::call('cache:clear');
                $messages[] = 'Views and caches cleared';
            } catch (\Throwable $e) {}

            $count = CountyPage::count();
            $messages[] = "County pages table is healthy ({$count} pages active)";

            return redirect('admin/county-pages')->with('success', implode(' | ', $messages));
        } catch (\Throwable $e) {
            return redirect('admin/county-pages')->with('error', 'Repair failed: ' . $e->getMessage());
        }
    }

    public function toggleCountyPageStatus($id)
    {
        if (!session()->has('user')) return redirect('login');
        $countyPage = CountyPage::findOrFail($id);
        $countyPage->status = !$countyPage->status;
        $countyPage->save();
        return redirect()->back()->with('success', 'Page Status Updated Successfully!');
    }

    public function deleteCountyPage($id)
    {
        if (!session()->has('user')) return redirect('login');
        $countyPage = CountyPage::findOrFail($id);
        if ($countyPage->hero_bg_image && file_exists(public_path('uploads/counties/' . $countyPage->hero_bg_image))) {
            @unlink(public_path('uploads/counties/' . $countyPage->hero_bg_image));
        }
        $countyPage->delete();
        return redirect()->back()->with('success', 'County Landing Page Deleted Successfully!');
    }
}

