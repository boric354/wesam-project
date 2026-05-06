<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TaskController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ---------- Public Routes ----------

Route::post('/register', [AuthController::class, 'registerStudent']);
Route::post('/login', [AuthController::class, 'loginStudent']);

Route::post('/company/register', [AuthController::class, 'registerCompany']);
Route::post('/company/login', [AuthController::class, 'loginCompany']);

Route::get('/tasks', [TaskController::class, 'index']);

// ---------- Protected Routes (Sanctum token required) ----------

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'user' => $user,
            'role' => $user instanceof \App\Models\Company ? 'company' : 'student',
        ]);
    });

    Route::post('/logout', [AuthController::class, 'logout']);
});
