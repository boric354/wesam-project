<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // ─── Student Register ──────────────────────────────────────────────────────

    public function registerStudent(Request $request)
    {
        $validated = $request->validate([
            'name'                  => 'required|string|max:255',
            'email'                 => 'required|email|max:255|unique:students,email',
            'password'              => 'required|string|min:8|confirmed',
            'university'            => 'required|string|max:255',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $student = Student::create($validated);

        $token = $student->createToken('student-auth')->plainTextToken;

        return response()->json([
            'message'      => 'Student registered successfully.',
            'role'         => 'student',
            'user'         => $student,
            'access_token' => $token,
            'token_type'   => 'Bearer',
        ], 201);
    }

    // ─── Student Login ─────────────────────────────────────────────────────────

    public function loginStudent(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $student = Student::where('email', $request->email)->first();

        if (! $student || ! Hash::check($request->password, $student->password)) {
            return response()->json(['message' => 'Invalid credentials.'], 401);
        }

        if ($student->is_suspended) {
            return response()->json(['message' => 'This account has been suspended.'], 403);
        }

        // Revoke all previous tokens before issuing a new one
        $student->tokens()->delete();

        $token = $student->createToken('student-auth')->plainTextToken;

        return response()->json([
            'message'      => 'Login successful.',
            'role'         => 'student',
            'user'         => $student,
            'access_token' => $token,
            'token_type'   => 'Bearer',
        ]);
    }

    // ─── Company Register ──────────────────────────────────────────────────────

    public function registerCompany(Request $request)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'contact_person' => 'required|string|max:255',
            'email'          => 'required|email|max:255|unique:companies,email',
            'password'       => 'required|string|min:8|confirmed',
            'industry'       => 'nullable|string|max:255',
            'phone'          => 'nullable|string|max:20',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $company = Company::create($validated);

        $token = $company->createToken('company-auth')->plainTextToken;

        return response()->json([
            'message'      => 'Company registered successfully.',
            'role'         => 'company',
            'user'         => $company,
            'access_token' => $token,
            'token_type'   => 'Bearer',
        ], 201);
    }

    // ─── Company Login ─────────────────────────────────────────────────────────

    public function loginCompany(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $company = Company::where('email', $request->email)->first();

        if (! $company || ! Hash::check($request->password, $company->password)) {
            return response()->json(['message' => 'Invalid credentials.'], 401);
        }

        if ($company->is_suspended) {
            return response()->json(['message' => 'This company account has been suspended.'], 403);
        }

        // Revoke all previous tokens before issuing a new one
        $company->tokens()->delete();

        $token = $company->createToken('company-auth')->plainTextToken;

        return response()->json([
            'message'      => 'Login successful.',
            'role'         => 'company',
            'user'         => $company,
            'access_token' => $token,
            'token_type'   => 'Bearer',
        ]);
    }

    // ─── Logout ────────────────────────────────────────────────────────────────

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully.']);
    }
}
