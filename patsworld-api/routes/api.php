<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

// Ruta para el login desde la app móvil en Expo
Route::post('/login', [AuthController::class, 'login']);