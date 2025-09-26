// ... existing code ...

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

    public function guard()
    {
        return $this->belongsToMany(Guard::class, 'guard_canine')->withTimestamps()->withPivot('assigned_by', 'assignment_date');
    }

    public function clients()
    {
        return $this->belongsToMany(Client::class, 'client_canine')->withTimestamps()->withPivot('assigned_by', 'assignment_date');
    }
}
