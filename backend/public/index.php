<?php
require_once "../vendor/autoload.php";
session_start();

use App\Core\Application;

$app = new Application();
$app->run();
