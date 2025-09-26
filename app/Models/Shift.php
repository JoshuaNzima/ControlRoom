<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Shift extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'start_time',
        'end_time',
        'status',
        'rotation',
    ];

    public function assignments()
    {
        return $this->hasMany(Assignment::class);
    }

    public function attendances()
    {
        return $this->hasMany(Attendance::class);
    }
    public function guard()
    {
        return $this->hasMany(Guard::class);
    }
    public function client()
    {
        $this->belongsTo(Client::class);
    }
    public function shift()
    {
        $this->belongsTo(Shift::class);
    }
    
}
