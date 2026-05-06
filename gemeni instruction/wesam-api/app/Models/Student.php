<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Student extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'students';

    protected $fillable = [
        'name',
        'email',
        'password',
        'university',
        'major',
        'graduation_year',
        'bio',
        'phone',
        'linkedin_url',
        'github_url',
        'profile_photo',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'rating'          => 'float',
        'rating_count'    => 'integer',
        'total_earnings'  => 'float',
        'is_suspended'    => 'boolean',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class, 'assigned_student_id');
    }

    public function badges()
    {
        return $this->belongsToMany(Badge::class, 'student_badges')
                    ->withPivot('awarded_at');
    }
}
