<?php
namespace App\Http\Controllers;

use App\Models\Statut;
use Illuminate\Http\Request;

class StatutController extends Controller
{
    public function index()
    {
        return Statut::all(['id', 'libelle']);
    }

    public function store(Request $request)
    {
        $request->validate(['libelle' => 'required|string|max:255']);
        $statut = Statut::create($request->all());
        return response()->json($statut, 201);
    }

    public function show($id)
    {
        return Statut::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $statut = Statut::findOrFail($id);
        $statut->update($request->all());
        return response()->json($statut);
    }

    public function destroy($id)
    {
        $statut = Statut::findOrFail($id);
        $statut->delete();
        return response()->json(['message' => 'Statut supprimé']);
    }
}
