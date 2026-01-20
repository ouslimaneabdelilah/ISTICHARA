<?php

namespace App\Core;

use App\Core\Container\Resolver;
use App\Core\Container\ServiceContainer;
use App\Core\Database\Database;
use App\Core\Exception\ExceptionHandler;
use App\Core\Http\Request;
use App\Core\Router\Dispatcher;
use App\Core\Router\Router;
use App\Core\Router\RouterScanner;
use Monolog\Handler\StreamHandler;
use Monolog\Logger;

class Application
{
    private ServiceContainer $container;
    private Router $router;
    private Resolver $resolver;

    public function __construct()
    {
        $this->setupErrorHandling();
        $this->setupContainer();
        $this->setupDatabase();
        $this->setupRouting();
    }

    private function setupErrorHandling(): void
    {
        $logger = new Logger('istichara');
        $logger->pushHandler(new StreamHandler(__DIR__ . '/../../logs/app.log', Logger::ERROR));
        ExceptionHandler::init($logger);
        set_exception_handler([ExceptionHandler::class, 'handle']);
    }

    private function setupContainer(): void
    {
        $this->container = ServiceContainer::getInstance();
    }

    private function setupDatabase(): void
    {
        $db = new Database();
        $this->container->set(Database::class, $db);
    }

    private function setupRouting(): void
    {
        $this->router = new Router();
        $this->container->set(Router::class, $this->router);

        $this->resolver = new Resolver();
        $this->container->set(Resolver::class, $this->resolver);

        $scanner = new RouterScanner($this->router);
        $scanner->scan(__DIR__ . '/../Controllers');
    }

    private function handleCors(): void
    {
        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit;
        }
    }

    public function run(): void
    {
        $this->handleCors();

        $request = Request::createFormGlobals();
        $this->container->set(Request::class, $request);

        try {
            $dispatcher = new Dispatcher($this->router, $this->resolver);
            $response = $dispatcher->run($request);
            $response->send();
        } catch (\Throwable $e) {
            ExceptionHandler::handle($e);
        }
    }
}
