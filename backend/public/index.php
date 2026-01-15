<?php
require_once "../vendor/autoload.php";
session_start();

use App\Core\Container\Resolver;
use App\Core\Container\ServiceContainer;
use App\Core\Database\Database;
use App\Core\Http\Request;
use App\Core\Kernel;
use App\Core\Router\Router;
use App\Core\Exception\ExceptionHandler;
use Monolog\Logger;
use Monolog\Handler\StreamHandler;

$logger = new Logger('istichara');
$logger->pushHandler(new StreamHandler(__DIR__ . '/../logs/app.log', Logger::ERROR));

ExceptionHandler::init($logger);
set_exception_handler([ExceptionHandler::class, 'handle']);



$container = ServiceContainer::getInstance();
$request = Request::createFormGlobals();
$container->set(Request::class, $request);

$db = new Database();
$container->set(Database::class, $db);

$router = new Router();
$container->set(Router::class, $router);

$resolver = new Resolver();
$container->set(Resolver::class, $resolver);

$kernel = new Kernel($router, $resolver);



$response = $kernel->handle($request);
$response->send();