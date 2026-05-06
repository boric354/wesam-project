<?php

use App\Models\Company;
use App\Models\Student;
use App\Models\User;

return [

    'defaults' => [
        'guard'     => 'web',
        'passwords' => 'users',
    ],

    'guards' => [
        'web' => [
            'driver'   => 'session',
            'provider' => 'users',
        ],

        'student' => [
            'driver'   => 'sanctum',
            'provider' => 'students',
        ],

        'company' => [
            'driver'   => 'sanctum',
            'provider' => 'companies',
        ],
    ],

    'providers' => [
        'users' => [
            'driver' => 'eloquent',
            'model'  => User::class,
        ],

        'students' => [
            'driver' => 'eloquent',
            'model'  => Student::class,
        ],

        'companies' => [
            'driver' => 'eloquent',
            'model'  => Company::class,
        ],
    ],

    'passwords' => [
        'users' => [
            'provider' => 'users',
            'table'    => env('AUTH_PASSWORD_RESET_TOKEN_TABLE', 'password_reset_tokens'),
            'expire'   => 60,
            'throttle' => 60,
        ],
    ],

    'password_timeout' => env('AUTH_PASSWORD_TIMEOUT', 10800),

];
