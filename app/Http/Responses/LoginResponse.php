<?php

namespace App\Http\Responses;

use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Inertia\Inertia;

class LoginResponse implements LoginResponseContract
{
    /**
     * Create an HTTP response that represents the object.
     */
    public function toResponse($request)
    {
        $user = $request->user();

        if ($user->hasRole('super-admin')) {
            return redirect()->intended('/super-admin/dashboard');
                }
        if ($user->hasRole('administrator')) {
            return redirect('/admin/dashboard');
        }
        if ($user->hasRole('finance')) {
            return redirect('/finance/dashboard');
        }

    }
}