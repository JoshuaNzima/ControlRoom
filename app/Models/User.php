<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasRoles;

    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, TwoFactorAuthenticatable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function assignmentsAsGuard()
    {
        return $this->hasMany(Assignment::class, 'guard_id');
    }
    public function assignmentsAsSupervisor()
    {
        return $this->hasMany(Assignment::class, 'supervisor_id');
    }
    public function attendances()
    {
        return $this->hasMany(Attendance::class, 'guard_id');
    }

    public function clients()
    {
        return $this->hasMany(Client::class, 'supervisor_id');
    }

    public function shifts()
    {
        return $this->hasMany(Shift::class, 'supervisor_id');
    }  
    public function supervisedShifts()
    {
        return $this->hasMany(Shift::class, 'supervisor_id');
    }
}
