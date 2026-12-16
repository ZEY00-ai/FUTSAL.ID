<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Services\Auth\AuthService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Throwable;

class AuthController extends Controller
{
    protected $AuthService;

    public function __construct(private readonly AuthService $authService)
    {
        $this->AuthService = $authService;
    }

    public function signup(RegisterRequest $request)
    {
        try {
            $result = $this->AuthService->register($request->validated());

            return response()->json([
                'message'   => 'Register Berhasil',
                'user'      => $result['user'],
                'token'     => $result['token'],
            ], 201);
        } catch (Throwable $e) {
            Log::error('Register Error: ' . $e->getMessage());

            return response()->json([
                'message' => 'Register gagal. Terjadi kesalahan pada server.',
            ], 500);
        }
    }
}
