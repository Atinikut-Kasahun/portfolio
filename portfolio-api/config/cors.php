<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    | Your Next.js frontend (on the same cPanel domain) needs to call this API.
    | Update 'allowed_origins' to match your actual frontend URL.
    */

    'paths' => ['*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        // Replace with your actual domain(s)
        'https://yourdomain.com',
        'http://localhost:3000',  // for local development
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true, // Required so cookies are sent cross-origin

];
