<?php

namespace App\Core\Router;

use App\Core\Container\Resolver;
use App\Core\Http\Request;
use App\Core\Http\Response;

class Dispatcher
{
    public function __construct(private Router $router, private Resolver $resolver) {}
    public function run(Request $request)
    {
        $methode = $request->getMethode();
        $path = $request->getPath();
        foreach ($this->router->getRoutes() as $route) {
            $pattern = preg_replace('/\{[^\}]+\}/', '([^/]+)', $route->path);
            $pattern = "#^" . $pattern . "$#";
            if ($route->methode === $methode && preg_match($pattern, $path, $matches)) {
                array_shift($matches);
                if (!empty($route->middlewares)) {
                    foreach ($route->middlewares as $middlewareClass) {
                        $middleware = $this->resolver->autocreation($middlewareClass);
                        $middleware->handle($request);
                    }
                }
                $controller = $this->resolver->autocreation($route->controller);
                $action = $route->action;
                $reflectionMethod = new \ReflectionMethod($controller, $action);
                $params = $reflectionMethod->getParameters();
                $depandencies = [];
                foreach ($params as $param) {
                    $type = $param->getType();
                    if ($type && $type->getName() === Request::class) {
                        $depandencies[] = $request;
                    } else {
                        $value = array_shift($matches);
                        if ($type && $type->getName() === 'int' && is_numeric($value)) {
                            $value = (int) $value;
                        }
                        $depandencies[] = $value;
                    }
                }
                $response =  call_user_func_array([$controller, $action], $depandencies);
                if ($response instanceof Response) {
                    return $response;
                }
                return Response::json($response ?? []);
            }
        }
        return Response::json(['error' => '404 - Page not found !'], 404);
    }
}
