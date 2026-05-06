<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function register(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:students',
        'password' => 'required|string|min:8',
        'university' => 'required|string|max:255', // 1. Add this validation rule
    ]);

    if ($validator->fails()) {
        return response()->json($validator->errors(), 422);
    }

    $student = Student::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'university' => $request->university, // 2. Map the request data here
    ]);

    $token = $student->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Student registered successfully',
        'student' => $student,
        'access_token' => $token,
        'token_type' => 'Bearer',
    ]);
}
	public function login(Request $request)
    {
        // 1. Validate the incoming request
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // 2. Find the student by email
        $student = Student::where('email', $request->email)->first();

        // 3. Check if student exists and the password matches the hashed version in the database
        if (! $student || ! Hash::check($request->password, $student->password)) {
            return response()->json(['message' => 'Invalid login details'], 401);
        }

        // 4. Create a fresh digital "key" (token) for this session
        $token = $student->createToken('auth_token')->plainTextToken;

        // Inside public function login(Request $request)
return response()->json([
    'message' => 'Login successful',
    'student' => $student, // Add this line so the frontend knows your name!
    'access_token' => $token,
    'token_type' => 'Bearer',
]);
    }
}