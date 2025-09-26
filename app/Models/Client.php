<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Client extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'location',
        'type',
        'status',
    ];

    public function assignments()
    {
        return $this->hasMany(Assignment::class);
    }
    public function attendances()
    {
        return $this->hasMany(Attendance::class);
    }
    public function guards()
    {
        return $this->hasManyThrough(Guard::class, Assignment::class, 'client_id', 'id', 'id', 'guard_id');
    }
    public function canines()
    {
        return $this->hasManyThrough(Canine::class, Assignment::class, 'client_id', 'id', 'id', 'canine_id');
    }
}
