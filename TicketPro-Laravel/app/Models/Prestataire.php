<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;


class Prestataire extends Model
{
    use HasFactory, HasApiTokens;  // Ajoutez HasApiTokens ici

    protected $table = 'prestataires';

    protected $fillable = [
        'description', // nom du société
        'tel',
        'email',
        'password',
    ];
    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Relation avec Project
    public function projects()
    {
        return $this->hasMany(Project::class);
    }

    // Relation avec Ticket
    public function tickets()
    {
        return $this->hasMany(Ticket::class);
    }
}
