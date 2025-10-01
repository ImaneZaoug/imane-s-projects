<?php
namespace App\Http\Controllers;

use App\Models\Prestataire;
use Illuminate\Http\Request;

class PrestataireController extends Controller
{
    public function index()
    {
        return Prestataire::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'description' => 'required|string',
            'tel' => 'required|string|max:20',
            'email' => 'required|email|unique:prestataires',
            'password' => 'required|string|min:6',
        ]);

        $prestataire = Prestataire::create([
            'description' => $request->description,
            'tel' => $request->tel,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);

        return response()->json($prestataire, 201);
    }

    public function show($id)
    {
        return Prestataire::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $prestataire = Prestataire::findOrFail($id);
        $prestataire->update($request->all());
        return response()->json($prestataire);
    }

    public function destroy($id)
    {
        $prestataire = Prestataire::findOrFail($id);
        $prestataire->delete();
        return response()->json(['message' => 'Prestataire supprimé']);
    }
}
