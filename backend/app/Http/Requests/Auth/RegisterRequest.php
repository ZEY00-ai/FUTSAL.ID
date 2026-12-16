<?php

namespace App\Http\Requests\Auth;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name'       => ['required', 'string', 'max:50'],
            'email'      => ['required', 'email', 'max:150', 'unique:users, email'],
            'no_hp'      => ['required', 'string', 'max:20', 'unique:users, no_hp'],
            'password'   => ['required', 'string', 'min:8', 'confirmed'],
        ];
    }
    
    public function messages(): array
    {
        return [
            'email.unique'       => 'Email ini sudah terdaftar.',
            'no_hp.unique'       => 'Nomor HP ini sudah digunakan akun lain.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
        ];
    }
}
