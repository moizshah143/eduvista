<?php
declare(strict_types=1);

// Copy this file to config.php on the PHP host and replace every placeholder.
// Keep config.php outside the public web root. Never commit real credentials.
return [
    'database' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'CHANGE_ME',
        'username' => 'CHANGE_ME',
        'password' => 'CHANGE_ME',
    ],
    'allowed_origin' => 'https://eduvista-pk.vercel.app',
    'inbox_password' => 'CHANGE_THIS_TO_A_LONG_RANDOM_PASSWORD',
];
