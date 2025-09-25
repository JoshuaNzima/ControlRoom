<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Attendance extends Model
{
    use HasFactory;

    protected $fillable = [
        'guard_id',
        'shift_id',
        'date',
        'check_in',
        'check_out',
        'status',
    ];

    public function guard()
    {
        return $this->belongsTo(Guard::class);
    }

    public function shift()
    {
        return $this->belongsTo(Shift::class);
    }   

}
