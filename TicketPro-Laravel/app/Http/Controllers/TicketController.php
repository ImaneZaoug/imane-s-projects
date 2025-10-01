<?php
namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
class TicketController extends Controller
{
    public function index()
{
    // Always load all tickets with relationships
    $tickets = Ticket::with(['prestataire', 'user', 'project', 'statut'])
                ->orderBy('created_at', 'desc')
                ->get();

    return response()->json($tickets);
}
public function assign(Request $request, $ticketId)
{
    $request->validate([
        'user_id' => 'required|exists:users,id'
    ]);

    $ticket = Ticket::findOrFail($ticketId);
    $ticket->user_id = $request->user_id;
    $ticket->save();

    return response()->json([
        'message' => 'Developer assigned successfully',
        'ticket' => $ticket->load('user')
    ]);
}

    // public function store(Request $request)
    // {
    //     $request->validate([
    //         'description' => 'required|string',
    //         'date_creation' => 'required|date',
    //         'prestataire_id' => 'required|exists:prestataires,id',
    //         'user_id' => 'nullable|exists:users,id',
    //         'project_id' => 'required|exists:projets,id',
    //         'statut_id' => 'required|exists:statuts,id',
    //         'reponse' => 'nullable|string',
    //     ]);

    //     $ticket = Ticket::create($request->all());
    //     return response()->json($ticket, 201);
    // }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'description' => 'required|string',
                'date_creation' => 'required|date',
                'project_id' => 'required|exists:projects,id',
            ]);

            // Get authenticated prestataire using the correct guard
            $prestataire = auth('sanctum')->user();

            if (!$prestataire) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            $ticket = Ticket::create([
                'description' => $request->description,
                'date_creation' => $request->date_creation,
                'project_id' => $request->project_id,
                'prestataire_id' => $prestataire->id,  // Use the id property directly
                'statut_id' => 1,
                'user_id' => null,
                'reponse' => null,
            ]);

            return response()->json($ticket, 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Ticket creation failed',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function show($id)
    {
        return Ticket::with(['prestataire', 'user', 'project', 'statut'])->findOrFail($id);
    }

    // public function update(Request $request, $id)
    // {
    //     $ticket = Ticket::findOrFail($id);
    //     $ticket->update($request->all());
    //     return response()->json($ticket);
    // }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'statut_id' => 'required|exists:statuts,id',
            'reponse' => 'nullable|string|max:1000'
        ]);

        $ticket = Ticket::findOrFail($id);
        $ticket->update($validated);

        return response()->json($ticket->load('statut'));
    }

    // update coté prestataire
public function updateByPrestataire(Request $request, $id)
{

    $validated = $request->validate([
        'description' => 'required|string|max:255',
        'project_id' => 'required|exists:projects,id',
    ]);

    $ticket = Ticket::findOrFail($id);
    $ticket->update($validated);

    return response()->json($ticket->load(['project', 'statut']));
}


    public function destroy($id)
    {
        $ticket = Ticket::findOrFail($id);
        $ticket->delete();
        return response()->json(['message' => 'Ticket supprimé']);
    }

    // ✅ Traiter ticket
    public function traiter(Request $request, $id)
    {
        $ticket = Ticket::findOrFail($id);
        $request->validate([
            'statut_id' => 'required|exists:statuts,id',
            'reponse' => 'required|string',
            'user_id' => 'required|exists:users,id',
        ]);

        $ticket->update([
            'statut_id' => $request->statut_id,
            'reponse' => $request->reponse,
            'user_id' => $request->user_id,
        ]);

        return response()->json(['message' => 'Ticket traité avec succès']);
    }
}
