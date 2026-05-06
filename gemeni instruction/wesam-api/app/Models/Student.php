<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class Student extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'students'; // This tells Laravel to use your students table

   protected $fillable = [
    'name',
    'email',
    'password',
    'university', // Make sure this line is here!
];

    protected $hidden = [
        'password', 
        'remember_token',
    ];
}