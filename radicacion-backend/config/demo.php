<?php

// Con DEMO_MODE=true los documentos salen marcados como sin validez.
return [
    'activo' => (bool) env('DEMO_MODE', false),
];
