<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\ContactController;
use App\Http\Controllers\AppointmentController;

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EngagementLetterController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/disclaimer', function () {
    return view('disclaimer');
})->name('disclaimer');

Route::get('/privacy', function () {
    return view('privacy');
})->name('privacy');

Route::get('/terms', function () {
    return view('terms');
})->name('terms');

Route::get('/indiana/tax-preparation-services-in-Greenwood', function () {
    return view('greenwood');
})->name('greenwood');

Route::get('/indiana/individual-tax-services-in-greenwood', function () {
    return view('individual-tax-greenwood');
})->name('individual-tax-greenwood');

Route::get('/indiana/online-payroll-services-in-greenwood', function () {
    return view('online-payroll-greenwood');
})->name('online-payroll-greenwood');


// Admin and Auth
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Temporary seed route - Remove in production
/*
Route::get('/seed-user', function () {
    $user = \App\Models\User::firstOrCreate(
        ['email' => 'client@example.com'],
        [
            'name' => 'Demo Client',
            'password' => \Illuminate\Support\Facades\Hash::make('password123'),
        ]
    );
    return "Test user created: client@example.com / password123. <a href='/login'>Login here</a>";
});
*/

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/admin/dashboard', [AdminController::class, 'index'])->name('admin.dashboard');
    Route::post('/documents/upload', [DashboardController::class, 'upload'])->name('documents.upload');
});

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::post('/appointments', [AppointmentController::class, 'store'])->name('appointments.store');
Route::post('/engagement-letters', [EngagementLetterController::class, 'store'])->name('engagement-letters.store');
