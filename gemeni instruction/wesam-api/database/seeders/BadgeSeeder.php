<?php

namespace Database\Seeders;

use App\Models\Badge;
use Illuminate\Database\Seeder;

class BadgeSeeder extends Seeder
{
    public function run(): void
    {
        $badges = [
            ['name' => 'First Task', 'name_ar' => 'أول مهمة', 'description' => 'Successfully completed your first task', 'icon' => '🏆', 'criteria_key' => 'first_task_complete'],
            ['name' => 'Fast Delivery', 'name_ar' => 'تسليم سريع', 'description' => 'Delivered 3 tasks ahead of schedule', 'icon' => '⚡', 'criteria_key' => 'fast_delivery'],
            ['name' => '5-Star Rating', 'name_ar' => 'تقييم خمس نجوم', 'description' => 'Received a 5-star rating from a company', 'icon' => '⭐', 'criteria_key' => 'five_star_rating'],
            ['name' => 'Top Expert', 'name_ar' => 'خبير متميز', 'description' => '4.5+ rating across 5+ completed tasks', 'icon' => '💎', 'criteria_key' => 'top_expert'],
        ];

        foreach ($badges as $badge) {
            Badge::updateOrCreate(['criteria_key' => $badge['criteria_key']], $badge);
        }
    }
}