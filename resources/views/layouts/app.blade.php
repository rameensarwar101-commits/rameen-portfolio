<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{{ config('portfolio.profile.name') }} – Web Developer</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Fira+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('css/portfolio.css') }}">
<script>document.documentElement.classList.add("js");</script>
</head>
<body>
<div id="bar"></div><div id="cur"></div>

{{-- Navbar: on phones the links open from the menu button --}}
<nav id="nav"><div class="wrap"><a href="#hero" class="logo">R</a>
<ul>
    <li><a href="#about">About</a></li><li><a href="#skills">Skills</a></li><li><a href="#work">Work</a></li>
    <li><a href="#process">Process</a></li><li><a href="#contact">Contact</a></li>
</ul>
<a class="btn fill" href="#contact">Let’s talk <i>→</i></a>
<button class="mb" id="mb" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div></nav>

@yield('content')

<footer>© {{ date('Y') }} {{ config('portfolio.profile.name') }}</footer>

<script src="{{ asset('js/portfolio.js') }}"></script>
</body>
</html>
