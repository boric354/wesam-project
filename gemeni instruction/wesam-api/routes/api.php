<?php

use App\Http\Controllers\Api\TaskController;
use Illuminate\Support\Facades\Route;

// This creates the http://127.0.0.1:8000/api/tasks endpoint
Route::get('/tasks', [TaskController::class, 'index']);

use App\Http\Controllers\Api\AuthController;

// This creates the http://127.0.0.1:8000/api/register endpoint
Route::post('/register', [AuthController::class, 'register']);

// This creates the http://127.0.0.1:8000/api/login endpoint
Route::post('/login', [AuthController::class, 'login']);

use Illuminate\Http\Request;

// This allows the frontend to fetch your real name and data using your token
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});