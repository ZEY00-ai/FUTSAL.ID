<?php

namespace App\Services\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthService
{
    public function register(array $data): array
    {
        $user = User::create([
            'name'      =>$data['name'],
            'email'     =>$data['email'],
            'no_hp'     =>$data['no_hp'],
            'password'  =>Hash::make($data['password']),
            'role'      =>$data['role'] ?? 'user',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return [
            'user' => $user,
            'token'=> $token,
        ];
    }
}