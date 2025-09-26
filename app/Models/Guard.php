// ... existing code ...

<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class Guard extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'user_id',
        'badge_number',
        'rank',
        'shift',
        'status',
    ];

    public function assignments()
    {
        return $this->hasMany(Assignment::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function clients()
    {
        return $this->belongsToMany(Client::class, 'client_guard')->withTimestamps()->withPivot('assigned_by', 'assignment_date');
    }

    public function canines()
    {
        return $this->belongsToMany(Canine::class, 'guard_canine')->withTimestamps()->withPivot('assigned_by', 'assignment_date');
    }

    public function shifts()
    {
        return $this->hasMany(Shift::class);
    }
}
    public function user()
