<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            DemoAccountSeeder::class, // Must run first — TaskSeeder needs a company
            BadgeSeeder::class,
            TaskSeeder::class,
        ]);
    }
}
