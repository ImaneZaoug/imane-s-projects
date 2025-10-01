<?php
use App\Http\Controllers\{
    PrestataireController,
    StatutController,
    TicketController,
    ProjectController,
    UserController,
    AuthController,
    DashboardController
};

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function() {

Route::get('/users/{userId}/tickets', [UserController::class, 'getUserTickets']);

Route::get('/stats', [DashboardController::class, 'index']);

Route::apiResource('statuts', StatutController::class);
Route::apiResource('tickets', TicketController::class);
Route::patch('/tickets/{ticket}/assign', [TicketController::class, 'assign']);
Route::apiResource('users', UserController::class);
Route::apiResource('projects', ProjectController::class);
Route::apiResource('prestataires', PrestataireController::class);
Route::put('/tickets/{id}/prestataire-update', [TicketController::class, 'updateByPrestataire']);
Route::put('tickets/{id}/traiter', [TicketController::class, 'traiter']);

});


