<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Badge extends Model
{
    use HasFactory;

    // These match the columns you created in your migration
    protected $fillable = [
        'name', 'name_ar', 'description', 'icon', 'criteria_key'
    ];

    public function students()
    {
        return $this->belongsToMany(Student::class, 'student_badges')
                    ->withPivot('awarded_at');
    }
}