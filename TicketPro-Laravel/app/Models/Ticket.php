<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    use HasFactory;

    protected $table = 'tickets';

    protected $fillable = [
        'date_creation',
        'description',
        'prestataire_id',
        'statut_id',
        'project_id',
        'user_id',
        'reponse',
    ];


    // Relations
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    public function statut()
    {
        return $this->belongsTo(Statut::class);
    }

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
