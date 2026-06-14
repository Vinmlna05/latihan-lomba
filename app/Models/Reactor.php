<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reactor extends Model
{
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'nama',
        'lokasi',
        'status',
    ];

    protected static function booted()
    {
        static::creating(function ($model) {
            if (empty($model->id)) {
                $latest = static::orderBy('id', 'desc')->first();
                if (!$latest) {
                    $model->id = 'R-001';
                } else {
                    $num = (int) substr($latest->id, 2);
                    $model->id = 'R-' . str_pad($num + 1, 3, '0', STR_PAD_LEFT);
                }
            }
        });
    }
}
