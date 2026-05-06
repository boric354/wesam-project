<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $table = 'tasks';

    protected $fillable = [
        'company_id',
        'assigned_student_id',
        'title',
        'description',
        'budget',
        'deadline',
        'level',
        'status',
    ];

    protected $casts = [
        'budget'   => 'float',
        'deadline' => 'date',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function assignedStudent()
    {
        return $this->belongsTo(Student::class, 'assigned_student_id');
    }
}
