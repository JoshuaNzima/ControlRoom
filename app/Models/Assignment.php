<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Assignment extends Model
{
    use HasFactory;
    protected $fillable = [
        'supervisor_id',
        'guard_id',
        'shift_id',
        'client_id',
        'canine_id',
        'start_date',
        'end_date',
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
    public function supervisor()
    {
        return $this->belongsTo(User::class, 'supervisor_id');
    }
    public function client()
    {
        return $this->belongsTo(Client::class);
    }
    public function canine()
    {
        return $this->belongsTo(Canine::class);
    }
}
