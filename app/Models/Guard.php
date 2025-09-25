<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class Guards extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'employee_id',
        'rank',
        'shift',
        'status',
    ];

    public function assignments()
    {
        return $this->hasMany(Assignment::class);
    }
}
