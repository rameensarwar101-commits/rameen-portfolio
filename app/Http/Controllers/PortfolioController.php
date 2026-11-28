<?php

namespace App\Http\Controllers;

class PortfolioController extends Controller
{
    // All text comes from config/portfolio.php, so edit content there.
    public function index()
    {
        return view('portfolio', [
            'profile'  => config('portfolio.profile'),
            'facts'    => config('portfolio.facts'),
            'skills'   => config('portfolio.skills'),
            'projects' => config('portfolio.projects'),
            'process'  => config('portfolio.process'),
        ]);
    }
}
