<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Task;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        // We grab the first company to assign these tasks to
        $company = Company::first();
        if (!$company) return;

        $tasks = [
            [
                'title' => 'Build React Dashboard',
                'description' => 'Create a modern admin dashboard with charts and analytics.',
                'budget' => 850,
                'deadline' => now()->addDays(5),
                'level' => 'intermediate',
                'status' => 'posted',
            ],
            [
                'title' => 'UI Design for Mobile App',
                'description' => 'Design beautiful mobile app interface in Figma.',
                'budget' => 600,
                'deadline' => now()->addDays(7),
                'level' => 'beginner',
                'status' => 'posted',
            ],
        ];

        foreach ($tasks as $taskData) {
            $company->tasks()->create($taskData);
        }
    }
}