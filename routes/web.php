<?php

use App\Http\Controllers\ArchiveController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ArchiveController::class, 'index'])->name('home');
Route::get('/audio/{file}', function (string $file) {
    $path = public_path('radio/'.basename($file));
    abort_unless(is_file($path), 404);

    return response()->file($path);
})->where('file', '[A-Za-z0-9._-]+')->name('radio.file');
