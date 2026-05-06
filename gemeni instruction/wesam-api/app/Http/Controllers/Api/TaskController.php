<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task; // This links to your Task table

class TaskController extends Controller
{
    public function index()
    {
        // This grabs all the "posted" tasks you saw in phpMyAdmin
        return response()->json(Task::where('status', 'posted')->get());
    }
}
