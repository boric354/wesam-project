<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class Company extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name', 'contact_person', 'industry', 'email', 
        'password', 'phone', 'logo', 'rating', 'is_suspended'
    ];

    protected $hidden = ['password', 'remember_token'];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}