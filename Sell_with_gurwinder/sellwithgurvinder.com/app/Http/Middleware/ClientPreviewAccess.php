<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class ClientPreviewAccess
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // 1. If maintenance mode is not enabled, proceed normally
        $maintenanceEnabled = env('SITE_MAINTENANCE', false);
        if (!$maintenanceEnabled) {
            return $next($request);
        }

        // 2. Allow static assets, images, CSS, JS, etc.
        if (
            $request->is('assets/*') ||
            $request->is('public/assets/*') ||
            $request->is('favicon.ico') ||
            $request->is('robots.txt')
        ) {
            return $next($request);
        }

        $secretKey = env('SITE_PREVIEW_KEY', 'gurvinder2026');

        // 3. Check for the preview key in query string: ?preview=KEY or ?access=KEY
        $queryKey = $request->query('preview') ?: $request->query('access');
        if ($queryKey && hash_equals((string)$secretKey, (string)$queryKey)) {
            // Set session and long-lived cookie (30 days)
            session(['client_preview_access' => true]);
            $cookie = cookie('client_preview_access', '1', 60 * 24 * 30, '/', null, false, false);

            // Clean redirect removing ?preview=... from URL
            $cleanUrl = $request->url();
            return redirect($cleanUrl)->withCookie($cookie);
        }

        // 4. Check if user already has access via Session or Cookie
        if (session('client_preview_access') === true || $request->cookie('client_preview_access') === '1') {
            return $next($request);
        }

        // 5. Allow POST to /client-access for the key unlock form on the maintenance page
        if ($request->is('client-access') && $request->isMethod('POST')) {
            $enteredKey = $request->input('access_key');
            if ($enteredKey && hash_equals((string)$secretKey, (string)$enteredKey)) {
                session(['client_preview_access' => true]);
                $cookie = cookie('client_preview_access', '1', 60 * 24 * 30, '/', null, false, false);
                return redirect('/')->withCookie($cookie);
            }
            return redirect('/')->with('access_error', 'Invalid access key. Please check and try again.');
        }

        // 6. Otherwise, return the branded maintenance page with 503 status
        return response()->view('maintenance', [
            'brandName' => 'Sell With Gurvinder',
            'phone' => '317-832-6775',
            'phone2' => '765-823-0007',
            'email' => 'Info@sellwithgurvinder.com',
        ], 503);
    }
}
