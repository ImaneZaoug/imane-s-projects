<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $table = 'projects';

    protected $fillable = [
        'description',
        'date_debut',
        'date_fin',
        'prestataire_id',
    ];

    // Relation avec Prestataire
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    // Relation avec Ticket
    public function tickets()
    {
        return $this->hasMany(Ticket::class);
    }
  

}
