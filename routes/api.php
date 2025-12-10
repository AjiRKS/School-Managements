<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\KelasController;
use App\Http\Controllers\Api\GuruController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\ReportController;

// Test route 
Route::get('/test', function () {
    return response()->json([
        'message' => 'API Connected Successfully!',
        'status' => 'OK',
        'laravel_version' => app()->version(),
        'timestamp' => now()
    ]);
});

// Health check
Route::get('/ping', function () {
    return response()->json(['pong' => true]);
});

// CRUD Routes
Route::apiResource('kelas', KelasController::class);
Route::apiResource('gurus', GuruController::class);
Route::apiResource('siswas', SiswaController::class);

// Report Routes
Route::prefix('reports')->group(function () {
    Route::get('/siswa-per-kelas', [ReportController::class, 'siswaPerKelas']);
    Route::get('/guru-per-kelas', [ReportController::class, 'guruPerKelas']);
    Route::get('/laporan-lengkap', [ReportController::class, 'laporanLengkap']);
});
