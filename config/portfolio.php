<?php

// Edit your portfolio content here. No need to touch the Blade files.
return [

    'profile' => [
        'name'     => 'Rameen Sarwar',
        'first'    => 'Rameen',
        'last'     => 'Sarwar',
        'email'    => 'rameensarwar101@gmail.com',
        'phone'    => '0336 9138101',
        'linkedin' => 'https://www.linkedin.com/in/rameen-sarwar-a1034a3b3',
        'location' => 'Islamabad, Pakistan',
        'tagline'  => 'I design and build clean, practical websites with Laravel, MySQL and Bootstrap.',
        'lede'     => 'I like turning an idea into something people can click, scroll and actually use.',
        'about'    => [
            'I’m a Computer Science graduate from Quaid-i-Azam University, now focused on full-stack web development. I enjoy the whole path of a project: planning the screens, designing the database, writing the back end and polishing the front end until it feels easy to use.',
            'My work so far includes a Pakistan tourism website, a smart parking app and an e-commerce platform with smart shopping tools, and I’m building two more right now. I care about readable code and layouts that work on every screen.',
        ],
    ],

    'facts' => [
        ['Based in', 'Islamabad, Pakistan'],
        ['Education', 'BS Computer Science, Quaid-i-Azam University'],
        ['Focus', 'Laravel, MySQL, Bootstrap 5'],
        ['Open to', 'Junior web roles, internships, freelance work'],
    ],

    'skills' => [
        ['title' => 'Front end', 'items' => ['HTML5 and CSS3', 'Bootstrap 5', 'JavaScript', 'Responsive layouts']],
        ['title' => 'Back end',  'items' => ['PHP and Laravel', 'MySQL databases', 'CRUD and admin panels', 'MVC structure']],
        ['title' => 'Tools',     'items' => ['VS Code', 'Git and GitHub', 'Composer', 'Vercel', 'Clean, commented code']],
    ],

    // 'mock' must match a file in resources/views/partials/mock-{name}.blade.php
    // 'bg' is the colour behind the mockup (any CSS variable or colour).
    'projects' => [
        [
            'title' => 'Smart Parking App', 'status' => 'Completed', 'mock' => 'parking', 'bg' => 'var(--sage-l)',
            'desc' => 'A parking app that shows drivers which spots are free, lets them reserve one in advance and saves the time spent circling a full lot. Administrators manage lots, slots and bookings from one panel.',
            'features' => ['Live view of free and taken parking slots', 'Slot reservation with booking history', 'Admin panel for lots, slots and users', 'Simple layout that works with one hand'],
            'tags' => ['Mobile-first', 'Booking flow', 'Admin panel'],
        ],
        [
            'title' => 'TechForge', 'status' => 'Completed', 'mock' => 'techforge', 'bg' => 'var(--sky)',
            'desc' => 'An online store for tech products with smart shopping tools that help buyers choose the right device for their purpose and budget. It has a customer storefront and a full admin dashboard.',
            'features' => ['Smart search and recommendations by purpose and budget', 'Product comparison and a wishlist with price-drop alerts', 'Order tracking timeline and customer reviews', 'Admin dashboard for inventory, orders and customers', 'Checkout with Cash on Delivery, Easypaisa, card and PayPal'],
            'tags' => ['Laravel', 'MySQL', 'E-commerce', 'Admin dashboard'],
        ],
        [
            'title' => 'Dream Destination Planner', 'status' => 'Completed', 'mock' => 'dream', 'bg' => 'var(--butter-l)',
            'desc' => 'A website that introduces the most beautiful places in Pakistan and helps visitors discover where to go next, using a clean, easy-to-scan card layout.',
            'features' => ['Destination cards in a tidy responsive grid', 'Layout built with Bootstrap 5 utility classes', 'Readable sections for places to visit', 'Works across phone, tablet and desktop'],
            'tags' => ['HTML', 'CSS', 'Bootstrap 5', 'Responsive'],
        ],
        [
            'title' => 'Fixit', 'status' => 'In progress', 'mock' => 'fixit', 'bg' => 'var(--terra-l)',
            'desc' => 'A platform for finding and booking local repair and home-service professionals.',
            'features' => [],
            'tags' => ['Service platform', 'Booking'],
        ],
        [
            'title' => 'Eventify', 'status' => 'In progress', 'mock' => 'eventify', 'bg' => 'var(--sky)',
            'desc' => 'A platform for creating, discovering and booking events, with a simple calendar view.',
            'features' => [],
            'tags' => ['Event platform', 'Calendar'],
        ],
    ],

    'process' => [
        ['Understand', 'What the site is for and who will use it.'],
        ['Plan', 'Pages, database and features, on paper first.'],
        ['Build', 'Step by step, with short functions and clear names.'],
        ['Refine', 'Test on phone and desktop, then fix the details.'],
    ],
];
