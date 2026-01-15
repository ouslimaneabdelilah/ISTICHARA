<?php

namespace App\Core\Router;

use App\Core\Router\Attributes\Route;
use ReflectionClass;

class RouterScanner
{
    public function __construct(private Router $router) {}
    public function scan($controller)
    {
        $filesControllers = glob($controller . '/*.php');
        foreach ($filesControllers as $fileController) {
            $className = "App\\Controllers\\" . basename($fileController, '.php');
            if (class_exists($className)) {
                $reflection = new ReflectionClass($className);
                $methodes = $reflection->getMethods();
                foreach ($methodes as $methode) {
                    $attributes = $methode->getAttributes(Route::class);
                    foreach ($attributes as $attribute) {
                        $route = $attribute->newInstance();
                        $this->router->add($route->method, $route->path, $className, $methode->getName(), $route->middlewares);
                    }
                }
            }
        }
    }
}
