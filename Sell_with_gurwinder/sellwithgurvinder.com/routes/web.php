<?php

use App\Http\Controllers\admin;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\home;
use App\Http\Controllers\manager;
use Illuminate\Support\Facades\Artisan;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|


Route::get('/', function () {
    return view('welcome');
});
*/

Route::get('/assets/{path}', function (string $path) {
    $candidatePaths = [
        public_path('assets/' . $path),
        base_path('assets/' . $path),
    ];

    foreach ($candidatePaths as $candidatePath) {
        if (is_file($candidatePath)) {
            return response()->file($candidatePath);
        }
    }

    abort(404);
})->where('path', '.*');

Route::get('/public/assets/{path}', function (string $path) {
    $candidatePaths = [
        public_path('assets/' . $path),
        base_path('assets/' . $path),
    ];

    foreach ($candidatePaths as $candidatePath) {
        if (is_file($candidatePath)) {
            return response()->file($candidatePath);
        }
    }

    abort(404);
})->where('path', '.*');

Route::post('/client-access', function() {
    return redirect('/');
});

Route::get('/', [home::class, 'home'])->name('home');
Route::get('/about', [home::class, 'about'])->name('about');
Route::get('/properties', [home::class, 'properties'])->name('properties');
Route::get('/contact', [home::class, 'contact'])->name('contact');
Route::get('/mortgage-calculator', [home::class, 'calculator'])->name('calculator');
Route::get('/portfolio',[home::class,'portfolio'])->name('portfolio');
Route::get('/login', [home::class, 'login'])->name('login');
Route::get('/register', [home::class, 'register'])->name('register');
Route::get('/residential', [home::class, 'residential'])->name('residential');
Route::get('/commercial', [home::class, 'commercial'])->name('commercial');
Route::get('/blog',[home::class,'blog'])->name('blog');
Route::get('/detailblog/{id}',[home::class,'detailblog'])->name('detailblog');
Route::get('/buy/{id}',[home::class,'buy'])->name('buy');
Route::get('/homedetails/{id}',[home::class,'buy'])->name('homedetails');
Route::get('/buy1',[home::class,'buy1'])->name('buy1');
Route::get('/sell',[home::class,'sell'])->name('sell');
Route::get('/rent',[home::class,'rent'])->name('rent');
Route::get('/invest',[home::class,'invest'])->name('invest');
// 301 SEO Redirects (from old URLs to target URLs)
Route::redirect('/johnson/land-for-sale-in-johnson', '/johnson/houses-for-sale-in-johnson', 301);
Route::redirect('/marion/real-estate-in-marion', '/marion/homes-for-sale-in-marion', 301);
Route::redirect('/morgan/property-for-sale-in-morgan', '/morgan/houses-for-sale-in-morgan', 301);
Route::redirect('/hendricks/real-estate-for-sale-in-hendricks', '/hendricks/houses-for-sale-in-hendricks', 301);
Route::redirect('/hendrics/real-estate-for-sale-in-hendrics', '/hendricks/houses-for-sale-in-hendricks', 301);
Route::redirect('/hamilton/real-estate-in-hamilton', '/hamilton/houses-for-sale-in-hamilton', 301);
Route::redirect('/boone/commercial-real-estate-Boone', '/boone/houses-for-sale-in-boone', 301);
Route::redirect('/boone/commercial-real-estate-boone', '/boone/houses-for-sale-in-boone', 301);

// Clean County URLs (domain.com/county) - dynamically redirects if assigned, or serves page
Route::get('/johnson', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('johnson'); })->name('johnson');
Route::get('/marion', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('marion'); })->name('marion');
Route::get('/howard', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('howard'); })->name('howard');
Route::get('/morgan', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('morgan'); })->name('morgan');
Route::get('/hendricks', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('hendricks'); })->name('hendricks');
Route::get('/putnam', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('putnam'); })->name('putnam');
Route::get('/hamilton', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('hamilton'); })->name('hamilton');
Route::get('/hancock', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('hancock'); })->name('hancock');
Route::get('/boone', function () { return app(\App\Http\Controllers\home::class)->countyLandingPage('boone'); })->name('boone');

// County Target SEO Pages (Serving the requested page content)
Route::get('/johnson/houses-for-sale-in-johnson', [home::class, 'johnsonHouses'])->name('johnson.houses');
Route::get('/marion/homes-for-sale-in-marion', [home::class, 'marionHomes'])->name('marion.homes');
Route::get('/howard/homes-for-sale-in-howard', [home::class, 'howardHomes'])->name('howard.homes');
Route::get('/morgan/houses-for-sale-in-morgan', [home::class, 'morganHouses'])->name('morgan.houses');
Route::get('/hendricks/houses-for-sale-in-hendricks', [home::class, 'hendricksHouses'])->name('hendricks.houses');
Route::get('/putnam/houses-for-sale-in-putnam', [home::class, 'putnamHouses'])->name('putnam.houses');
Route::get('/hamilton/houses-for-sale-in-hamilton', [home::class, 'hamiltonHouses'])->name('hamilton.houses');
Route::get('/hancock/houses-for-sale-in-hancock', [home::class, 'hancockHouses'])->name('hancock.houses');
Route::get('/boone/houses-for-sale-in-boone', [home::class, 'booneHouses'])->name('boone.houses');
Route::get('/boone/homes-for-sale-in-boone', [home::class, 'booneHomes'])->name('boone.homes');
Route::get('/indy/property-for-sale-in-indianapolis', [home::class, 'indyProperty'])->name('indy.property');
Route::get('/blog/new-homes-for-sale-indianapolis', [home::class, 'blogNewHomes'])->name('blog.newhomes');
Route::get('/blog/new-houses-for-sale-indianapolis', [home::class, 'blogNewHouses'])->name('blog.newhouses');
Route::get('/sitemap.xml', [home::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', function () {
    $robotsPath = public_path('robots.txt');
    if (!file_exists($robotsPath)) {
        $robotsPath = base_path('robots.txt');
    }
    if (file_exists($robotsPath)) {
        return response()->file($robotsPath, ['Content-Type' => 'text/plain']);
    }
    return response("User-agent: *\nDisallow: /admin\nDisallow: /manager\nDisallow: /login\nDisallow: /register\nAllow: /\n\nSitemap: https://www.sellwithgurvinder.com/sitemap.xml", 200)
        ->header('Content-Type', 'text/plain');
})->name('robots');
Route::get('/privacy-policy', [home::class, 'privacyPolicy'])->name('privacy.policy');
Route::get('/terms-of-use', [home::class, 'termsOfUse'])->name('terms.of.use');

Route::get('/test', function() { return view('test'); });
Route::get('/clear-cache', function() {
    Artisan::call('cache:clear');
    Artisan::call('config:clear');
    Artisan::call('view:clear');
    Artisan::call('route:clear');
    return "All caches cleared! Remove this route after use.";
});
Route::post('/contactform',[home::class,'contactform'])->name('contactform');
Route::get('/contactform', function() { return redirect()->route('contact'); });
Route::post('/registerform',[home::class,'registerform'])->name('registerform');
Route::get('/registerform', function() { return redirect()->route('register'); });
Route::post('/loginform',[home::class,'loginform'])->name('loginform');
Route::get('/loginform', function() { return redirect()->route('login'); });
// Admin Routes (supporting both /admin/* prefixed and non-prefixed paths)
Route::get('/admin', [admin::class, 'admin']);
Route::get('/admin/dashboard', [admin::class, 'admin']);

Route::get('/category', [admin::class, 'category']);
Route::get('/admin/category', [admin::class, 'category']);
Route::post('/categoryform', [admin::class, 'addcategory']);
Route::post('/admin/categoryform', [admin::class, 'addcategory']);

Route::get('/property', [admin::class, 'property']);
Route::get('/admin/property', [admin::class, 'property']);
Route::post('/property', [admin::class, 'saveOrUpdateProperty']);
Route::post('/admin/property', [admin::class, 'saveOrUpdateProperty']);
Route::post('/propertyform', [admin::class, 'addproperty']);
Route::post('/admin/propertyform', [admin::class, 'addproperty']);
Route::get('/property/delete/{id}', [admin::class, 'deleteproperty']);
Route::get('/admin/property/delete/{id}', [admin::class, 'deleteproperty']);
Route::match(['get', 'post'], '/property/update/{id?}', [admin::class, 'updateproperty']);
Route::match(['get', 'post'], '/admin/property/update/{id?}', [admin::class, 'updateproperty']);

Route::get('/registeredusers', [admin::class, 'registeredusers']);
Route::get('/admin/registeredusers', [admin::class, 'registeredusers']);

Route::get('/create-blog', [admin::class, 'blogs']);
Route::get('/admin/create-blog', [admin::class, 'blogs']);
Route::get('/view-blog', [admin::class, 'viewblog']);
Route::get('/admin/view-blog', [admin::class, 'viewblog']);
Route::post('/blogform', [admin::class, 'addblog']);
Route::post('/admin/blogform', [admin::class, 'addblog']);
Route::get('/blogdetails/{id}', [admin::class, 'blogdetails']);
Route::get('/admin/blogdetails/{id}', [admin::class, 'blogdetails']);

Route::get('/gallery', [admin::class, 'gallery']);
Route::get('/admin/gallery', [admin::class, 'gallery']);
Route::post('/galleryform', [admin::class, 'galleryform']);
Route::post('/admin/galleryform', [admin::class, 'galleryform']);

Route::get('/changepassword', [admin::class, 'changepassword']);
Route::get('/admin/changepassword', [admin::class, 'changepassword']);
Route::post('/changepasswordform', [admin::class, 'changepasswordform']);
Route::post('/admin/changepasswordform', [admin::class, 'changepasswordform']);

Route::get('/enquiry', [admin::class, 'enquiry']);
Route::get('/admin/enquiry', [admin::class, 'enquiry']);
Route::post('/admin/enquiry/add', [admin::class, 'add_enquiry'])->name('admin.enquiry.add');
Route::post('/admin/enquiry/update', [admin::class, 'update_enquiry'])->name('admin.enquiry.update');
Route::get('/admin/enquiry/delete/{id}', [admin::class, 'delete_enquiry'])->name('admin.enquiry.delete');

Route::get('/logout', [admin::class, 'logout']);
Route::get('/admin/logout', [admin::class, 'logout']);

Route::match(['get', 'post'], '/add-customer', [admin::class, 'add_customer']);
Route::match(['get', 'post'], '/admin/add-customer', [admin::class, 'add_customer']);
Route::get('/view-customer', [admin::class, 'view_customer']);
Route::get('/admin/view-customer', [admin::class, 'view_customer']);
Route::get('/customer-information/{id}', [admin::class, 'customer_information']);
Route::get('/admin/customer-information/{id}', [admin::class, 'customer_information']);
Route::match(['get', 'post'], '/edit-customer-information/{id}', [admin::class, 'edit_customer_information']);
Route::match(['get', 'post'], '/admin/edit-customer-information/{id}', [admin::class, 'edit_customer_information']);
Route::get('/delete-customer/{id}', [admin::class, 'delete_customer']);
Route::get('/admin/delete-customer/{id}', [admin::class, 'delete_customer']);

Route::match(['get', 'post'], '/add-staff', [admin::class, 'add_staff']);
Route::match(['get', 'post'], '/admin/add-staff', [admin::class, 'add_staff']);
Route::get('/view-staff', [admin::class, 'view_staff']);
Route::get('/admin/view-staff', [admin::class, 'view_staff']);
Route::get('/delete-staff/{id}', [admin::class, 'delete_staff']);
Route::get('/admin/delete-staff/{id}', [admin::class, 'delete_staff']);

// Country Landing Pages Admin Routes
Route::get('/admin/country-pages', [admin::class, 'countryPagesList']);
Route::get('/country-pages', [admin::class, 'countryPagesList']);
Route::get('/admin/country-pages/create', [admin::class, 'createCountryPage']);
Route::get('/country-pages/create', [admin::class, 'createCountryPage']);
Route::post('/admin/country-pages/store', [admin::class, 'storeCountryPage']);
Route::post('/country-pages/store', [admin::class, 'storeCountryPage']);
Route::get('/admin/country-pages/edit/{id}', [admin::class, 'editCountryPage']);
Route::get('/country-pages/edit/{id}', [admin::class, 'editCountryPage']);
Route::post('/admin/country-pages/update/{id}', [admin::class, 'updateCountryPage']);
Route::post('/country-pages/update/{id}', [admin::class, 'updateCountryPage']);
Route::get('/admin/country-pages/toggle-status/{id}', [admin::class, 'toggleCountryPageStatus']);
Route::get('/country-pages/toggle-status/{id}', [admin::class, 'toggleCountryPageStatus']);
Route::get('/admin/country-pages/delete/{id}', [admin::class, 'deleteCountryPage']);
Route::get('/country-pages/delete/{id}', [admin::class, 'deleteCountryPage']);

// Public Dynamic Country Landing Page Route
Route::get('/country/{slug}', [home::class, 'countryLandingPage'])->name('country.landing');

// County Landing Pages Admin Routes
Route::get('/admin/county-pages', [admin::class, 'countyPagesList']);
Route::get('/county-pages', [admin::class, 'countyPagesList']);
Route::get('/admin/county-pages/create', [admin::class, 'createCountyPage']);
Route::get('/county-pages/create', [admin::class, 'createCountyPage']);
Route::post('/admin/county-pages/store', [admin::class, 'storeCountyPage']);
Route::post('/county-pages/store', [admin::class, 'storeCountyPage']);
Route::get('/admin/county-pages/edit/{id}', [admin::class, 'editCountyPage']);
Route::get('/county-pages/edit/{id}', [admin::class, 'editCountyPage']);
Route::post('/admin/county-pages/update/{id}', [admin::class, 'updateCountyPage']);
Route::post('/county-pages/update/{id}', [admin::class, 'updateCountyPage']);
Route::get('/admin/county-pages/update/{id}', function($id) {
    return redirect('admin/county-pages/edit/' . $id);
});
Route::get('/county-pages/update/{id}', function($id) {
    return redirect('admin/county-pages/edit/' . $id);
});
Route::get('/admin/county-pages/toggle-status/{id}', [admin::class, 'toggleCountyPageStatus']);
Route::get('/county-pages/toggle-status/{id}', [admin::class, 'toggleCountyPageStatus']);
Route::get('/admin/county-pages/delete/{id}', [admin::class, 'deleteCountyPage']);
Route::get('/county-pages/delete/{id}', [admin::class, 'deleteCountyPage']);
Route::get('/admin/repair-county-pages', [admin::class, 'repairCountyPages']);
Route::get('/repair-county-pages', [admin::class, 'repairCountyPages']);

// Public Dynamic County Landing Page Route
Route::get('/county/{slug}', [home::class, 'countyLandingPage'])->where('slug', '.*')->name('county.landing');




// manager
Route::get('/manager',[manager::class,'manager']);
// Route::get('/user',[Home::class,'user']);
Route::get('manager/category',[manager::class,'category']);
Route::post('manager/categoryform',[manager::class,'addcategory']);
Route::get('manager/property',[manager::class,'property']);
Route::post('manager/property',[manager::class,'addproperty']);
Route::post('manager/propertyform',[manager::class,'addproperty']);
Route::get('manager/registeredusers',[manager::class,'registeredusers']);
Route::get('manager/create-blog',[manager::class,'blogs']);
Route::get('manager/view-blog',[manager::class,'viewblog']);
Route::post('manager/blogform',[manager::class,'addblog']);
Route::get('manager/blogdetails/{id}',[manager::class,'blogdetails']);
Route::get('manager/gallery',[manager::class,'gallery']);
Route::post('manager/galleryform',[manager::class,'galleryform']);
Route::get('manager/changepassword',[manager::class,'changepassword']);
Route::post('manager/changepasswordform',[manager::class,'changepasswordform']);
Route::get('manager/enquiry',[manager::class,'enquiry']);
Route::post('manager/enquiry/add', [manager::class, 'add_enquiry'])->name('manager.enquiry.add');
Route::post('manager/enquiry/update', [manager::class, 'update_enquiry'])->name('manager.enquiry.update');
Route::get('manager/enquiry/delete/{id}', [manager::class, 'delete_enquiry'])->name('manager.enquiry.delete');
Route::get('manager/logout',[manager::class,'logout']);
Route::match(['get', 'post'],'manager/add-customer',[manager::class,'add_customer']);
Route::get('manager/view-customer',[admin::class,'view_customer']);
Route::get('manager/customer-information/{id}',[manager::class,'customer_information']);
Route::match(['get', 'post'],'manager/edit-customer-information/{id}',[admin::class,'edit_customer_information']);
Route::get('manager/delete-customer/{id}',[manager::class,'delete_customer']);

Route::get('/debug-db', function() {
    try {
        \DB::connection()->getPdo();
        $tables = \DB::select('SHOW TABLES');
        $blog_exists = \Schema::hasTable('blog');
        $columns = [];
        if ($blog_exists) {
            $columns = \Schema::getColumnListing('blog');
        }
        return [
            'database_connection' => 'success',
            'database_name' => \DB::connection()->getDatabaseName(),
            'tables' => $tables,
            'blog_table_exists' => $blog_exists,
            'blog_columns' => $columns
        ];
    } catch (\Exception $e) {
        return [
            'database_error' => $e->getMessage(),
            'trace' => $e->getTraceAsString()
        ];
    }
});

Route::get('/lang/{locale}', function ($locale) {
    if (in_array($locale, ['en', 'es', 'ht', 'hi', 'pa', 'my'])) {
        session(['locale' => $locale]);
    }
    return redirect()->back();
})->name('lang.switch');

// Dynamic fallback for any county or custom landing page created in Admin Panel
Route::get('/county/{slug}', [home::class, 'countyLandingPage'])->where('slug', '.*')->name('county.landing');
Route::get('/{slug}', [home::class, 'countyLandingPage'])->where('slug', '.*');
