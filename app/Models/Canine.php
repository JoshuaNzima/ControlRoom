<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Canine extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'breed',
        'age',
        'color',
    ];

    public function assignments()
    {
        return $this->hasMany(Assignment::class);
    }
}
