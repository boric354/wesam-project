<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Student;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoAccountSeeder extends Seeder
{
    public function run(): void
    {
        // ── Demo Student Account ─────────────────────────────────────────────
        Student::updateOrCreate(
            ['email' => 'student@demo.com'],
            [
                'name'            => 'Ahmed Al-Rashidi',
                'password'        => Hash::make('password123'),
                'university'      => 'King Saud University',
                'major'           => 'Computer Science',
                'graduation_year' => 2025,
                'bio'             => 'A passionate CS student looking to gain real-world experience.',
                'phone'           => '+966501234567',
            ]
        );

        // ── Demo Company Account ─────────────────────────────────────────────
        Company::updateOrCreate(
            ['email' => 'company@demo.com'],
            [
                'name'           => 'TechVision Saudi',
                'contact_person' => 'Sara Al-Ghamdi',
                'industry'       => 'Technology',
                'password'       => Hash::make('password123'),
                'phone'          => '+966112345678',
            ]
        );
    }
}
