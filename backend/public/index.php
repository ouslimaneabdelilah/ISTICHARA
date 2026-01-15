<?php
require_once "../vendor/autoload.php";
session_start();

use App\Core\Container\Resolver;
use App\Core\Container\ServiceContainer;
use App\Core\Database\Database;
use App\Core\Database\DatabaseInterface;
use App\Core\Http\Request;
use App\Core\Kernel;
use App\Core\Router\Router;

$container = ServiceContainer::getInstance();
$request = Request::createFormGlobals();
$container->set(Request::class, $request);

$db = new Database();
$container->set(DatabaseInterface::class, $db);

$router = new Router();
$container->set(Router::class, $router);

$resolver = new Resolver();
$container->set(Resolver::class, $resolver);

$kernel = new Kernel($router, $resolver);
$response = $kernel->handle($request);
$response->send();