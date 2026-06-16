<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class AdminAuth
{
    /**
     * Protect routes that require admin authentication.
     * Checks for the 'admin_session' cookie set during login.
     */
    public function handle(Request $request, Closure $next)
    {
        if ($request->cookie('admin_session') !== 'authenticated') {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        return $next($request);
    }
}
