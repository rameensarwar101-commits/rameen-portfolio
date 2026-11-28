<?php

use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

// Home page: the whole portfolio lives on one page.
Route::get('/', [PortfolioController::class, 'index'])->name('home');
