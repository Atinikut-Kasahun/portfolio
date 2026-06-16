<?php

/*
|--------------------------------------------------------------------------
| Public Entry Point for cPanel / Shared Hosting
|--------------------------------------------------------------------------
| Place this file (and /public contents) in the web root (public_html/api/)
| on your cPanel server. The actual Laravel app lives one level above.
|
|  Folder structure on cPanel:
|  ~/portfolio-api/          ← Laravel app root (NOT public)
|  ~/public_html/api/        ← Only this index.php + assets go here
|      index.php             ← This file
|      .htaccess             ← The one in this same directory
|      projects/             ← Screenshot images served from here
|      resume.pdf            ← Resume PDF served from here
*/

define('LARAVEL_START', microtime(true));

// Composer autoload
require __DIR__.'/../../portfolio-api/vendor/autoload.php';

// Bootstrap the application
$app = require_once __DIR__.'/../../portfolio-api/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
)->send();

$kernel->terminate($request, $response);
