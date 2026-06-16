<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AboutController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ExperienceController;
use App\Http\Controllers\FooterController;
use App\Http\Controllers\ResumeController;
use App\Http\Controllers\ScreenshotController;

/*
|--------------------------------------------------------------------------
| Portfolio API Routes
|--------------------------------------------------------------------------
|
| Public routes (no auth needed — read-only data for the frontend)
| Protected routes (require admin_session cookie)
|
*/

// ── Public read-only routes ───────────────────────────────────────────────────

Route::get('/profile',    [ProfileController::class,    'show']);
Route::get('/about',      [AboutController::class,      'show']);
Route::get('/projects',   [ProjectController::class,    'index']);
Route::get('/experience', [ExperienceController::class, 'index']);
Route::get('/footer',     [FooterController::class,     'show']);

// ── Auth (public) ─────────────────────────────────────────────────────────────

Route::post('/auth/login',          [AuthController::class, 'login']);
Route::post('/auth/logout',         [AuthController::class, 'logout']);
Route::post('/auth/forgot',         [AuthController::class, 'forgot']);
Route::post('/auth/reset',          [AuthController::class, 'reset']);

// ── Protected admin routes ────────────────────────────────────────────────────

Route::middleware('admin.auth')->group(function () {

    // Profile
    Route::put('/profile', [ProfileController::class, 'update']);

    // About
    Route::put('/about', [AboutController::class, 'update']);

    // Projects
    Route::post('/projects',           [ProjectController::class, 'store']);
    Route::put('/projects/{id}',       [ProjectController::class, 'update']);
    Route::delete('/projects/{id}',    [ProjectController::class, 'destroy']);

    // Experience
    Route::post('/experience',         [ExperienceController::class, 'store']);
    Route::put('/experience/{id}',     [ExperienceController::class, 'update']);
    Route::delete('/experience/{id}',  [ExperienceController::class, 'destroy']);

    // Footer
    Route::put('/footer', [FooterController::class, 'update']);

    // Resume upload
    Route::post('/resume', [ResumeController::class, 'upload']);

    // Screenshot capture
    Route::post('/screenshot', [ScreenshotController::class, 'capture']);
});
