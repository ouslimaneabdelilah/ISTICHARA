<?php
namespace App\Core\Router;
class Router{
    private $routes=[];
    public function add($methode,$path,$controller,$action, array $middlewares){
        $this->routes[] = (object)[
            'methode' =>$methode,
            'path' =>$path,
            'controller' =>$controller,
            'action' => $action,
            'middlwares' =>$middlewares,
        ];
    }
    public function getRoutes(){
        return $this->routes;
    }
}