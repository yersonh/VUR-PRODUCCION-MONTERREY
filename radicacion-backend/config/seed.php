<?php

// Se leen por config() porque en producción env() devuelve null tras config:cache
return [
    'admin_password'    => env('ADMIN_PASSWORD'),
    'operador_password' => env('OPERADOR_PASSWORD'),
];
