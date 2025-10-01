<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Prestataire;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
// use Illuminate\Support\Facades\Auth;


class AuthController extends Controller
{




    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        // 🔍 1. Vérification dans la table des prestataires
        $prestataire = Prestataire::where('email', $request->email)->first();
        if ($prestataire && Hash::check($request->password, $prestataire->password)) {
            $token = $prestataire->createToken('api-token')->plainTextToken;

            return response()->json([
                'status' => 'success',
                'user' => $prestataire,
                'token' => $token,
                'role' => 'prestataire',
                'source' => 'prestataire'
            ]);
        }

        // 🔍 2. Vérification dans la table des utilisateurs
        $user = User::where('email', $request->email)->first();
        if ($user && Hash::check($request->password, $user->password)) {
            $token = $user->createToken('api-token')->plainTextToken;

            return response()->json([
                'status' => 'success',
                'user' => $user,
                'token' => $token,
                'role' => $user->role ?? 'utilisateur',
                'source' => 'user'
            ]);
        }

        // ❌ Aucun utilisateur trouvé
        return response()->json([
            'status' => 'error',
            'message' => 'Email ou mot de passe incorrect.'
        ], 401);
    }

// Déconnexion
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json(['message' => 'Déconnexion réussie']);
    }
}
