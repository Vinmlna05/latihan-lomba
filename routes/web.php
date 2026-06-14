<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ReactorController;

Route::prefix('api')->group(function () {
    Route::get('/reactors', [ReactorController::class, 'index']);
    Route::post('/reactors', [ReactorController::class, 'store']);
    Route::put('/reactors/{id}', [ReactorController::class, 'update']);
    Route::delete('/reactors/{id}', [ReactorController::class, 'destroy']);
});

Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');