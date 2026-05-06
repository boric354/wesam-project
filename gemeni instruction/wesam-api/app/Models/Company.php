<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Company extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'companies';

    protected $fillable = [
        'name',
        'contact_person',
        'industry',
        'email',
        'password',
        'phone',
        'logo',
        'rating',
        'is_suspended',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'rating'       => 'float',
        'is_suspended' => 'boolean',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}
