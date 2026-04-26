<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validar que la app móvil nos envíe correo y contraseña
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        // 2. Buscar al usuario directamente en tu tabla 'users'
        $user = DB::table('users')->where('email', $request->email)->first();

        // 3. Verificar si el usuario existe y si la contraseña coincide (en texto plano)
        if (!$user || $user->password !== $request->password) {
            return response()->json([
                'status' => 'error',
                'message' => 'Credenciales incorrectas. Verifica tu correo o contraseña.'
            ], 401);
        }

        // 4. Si todo está bien, devolvemos los datos (sin la contraseña)
        return response()->json([
            'status' => 'success',
            'message' => '¡Bienvenido a PatsWorld!',
            'user' => [
                'id' => $user->id,
                'full_name' => $user->full_name,
                'email' => $user->email,
                'role' => $user->role
            ]
        ], 200);
    }
}