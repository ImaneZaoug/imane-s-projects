<?php
namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProjectController extends Controller
{

    public function index()
    {
       return  Project::all();
       
    }


    public function store(Request $request)
    {
        $request->validate([
            'description' => 'required|string',
            'date_debut' => 'required|date',
            'date_fin' => 'required|date|after_or_equal:date_debut',
            'prestataire_id' => 'required|exists:prestataires,id',
        ]);

        $projet = Project::create($request->all());
        return response()->json($projet, 201);
    }

    public function show($id)
    {
        return Project::with('user')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $projet = Project::findOrFail($id);
        $projet->update($request->all());
        return response()->json($projet);
    }

    public function destroy($id)
    {
        $projet = Project::findOrFail($id);
        $projet->delete();
        return response()->json(['message' => 'Projet supprimé']);
    }
}
