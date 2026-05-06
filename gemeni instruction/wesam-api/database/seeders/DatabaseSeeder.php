<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // This tells Laravel to run your specific Wesam data seeders
        $this->call([
            BadgeSeeder::class,
            TaskSeeder::class,
        ]);
    }
}