<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\User;
use App\Models\Ticket;
use App\Models\Prestataire;
class DashboardController extends Controller
{
    public function index()
{
    return response()->json([
        'totalProjects' => Project::count(),
        'totalUsers' => User::count(),
        'totalTickets' => Ticket::count(),  // Si tu as une table "tickets"
        'totalPrestataires' => Prestataire::count(),  // Si tu as une table "providers" ou "prestataires"
    ]);
}
}
