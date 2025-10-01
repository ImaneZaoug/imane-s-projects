<?php
// return [
//     /*
//     |--------------------------------------------------------------------------
//     | Cross-Origin Resource Sharing (CORS) Configuration
//     |--------------------------------------------------------------------------
//     |
//     | Here you may configure your settings for cross-origin resource sharing
//     | or "CORS". This determines what cross-origin operations may execute
//     | in web browsers. You are free to adjust these settings as needed.
//     |
//     | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
//     |
//     */

//     'paths' => [
//         'api/*',
//         'sanctum/csrf-cookie',
//         'login',
//         'logout',
//         'register',
//         'forgot-password',
//         'reset-password',
//         'email/verify/*',
//         'user/profile-information',
//         'user/password',
//         'user/confirmed-password-status',
//         'user/confirm-password',
//     ],

//     'allowed_methods' => ['*'],

//     'allowed_origins' => [
//         'http://localhost:5173', // React avec Vite en local
//         'http://127.0.0.1:5173',
//         ],


//     'allowed_origins_patterns' => [],

//     'allowed_headers' => ['*'],

//     'exposed_headers' => [],

//     'max_age' => 0,

//     'supports_credentials' => true,
// ];

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'login', 'register', 'logout'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173'], // Seul le frontend
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
    

];
