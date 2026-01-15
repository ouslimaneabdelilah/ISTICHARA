<?php
namespace App\Core;

use App\Core\Container\Resolver;
use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Dispatcher;
use App\Core\Router\Router;
use App\Core\Router\RouterScanner;

class Kernel
{
    public function __construct(
        private Router $router,
        private Resolver $resolver
    ) {
        $scanner = new RouterScanner($this->router);
        $scanner->scan(__DIR__ . '/../Controllers');
    }

    public function handle(Request $request): Response
    {
        $dispatcher = new Dispatcher($this->router, $this->resolver);  
        return $dispatcher->run($request);
    }
}