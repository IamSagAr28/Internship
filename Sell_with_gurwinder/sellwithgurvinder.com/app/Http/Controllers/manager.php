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

class manager extends Controller
{
    public function manager()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            return view('manager.dashboard', ['data' => $data]);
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
            return view('manager.category', ['data' => $data, 'category' => $categorylist]);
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
            return view('manager.property', ['data' => $data, 'category' => $categorylist, 'property' => $propertylist]);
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
    public function registeredusers()
    {
        if (session()->has('user')) {
            $register = new register();
            $email = session('user');
            $data = $register->where('email', $email)->first();
            $data1 = $register->where('usertype', 'user')->get();
            return view('manager.registeredusers', ['data' => $data, 'data1' => $data1]);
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
            return view('manager.blog', ['data' => $data]);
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
            return view('manager.viewblog', ['data' => $data, 'blog' => $blogdata]);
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


            return view('manager.blogdetails', ['data' => $data, 'blogdata' => $blogdata]);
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
            return view('manager.gallery', ['data' => $data, 'gallery' => $gallerydata]);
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
            return view('manager.change-password', ['data' => $data]);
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
            return view('manager.enquiry', ['data' => $data, 'contact' => $contact]);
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
            return view('manager.view_customer', ['data' => $data, 'customer' => $customerlist]);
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
            return view('manager.customer_information', ['data' => $data, 'customerdata' => $customerdata]);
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

            return view('manager.create_customer', ['data' => $data]);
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
            return view('manager.edit_customer_information', ['data' => $data, 'customerdata' => $customer->where('id', $id)->first()]);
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
    public function logout()
    {
        session()->flush();
        return redirect('login');
    }
}
