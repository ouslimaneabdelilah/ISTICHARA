<?php

namespace App\Core\Container;

use App\Core\Http\Request;
use ReflectionClass;

class Resolver
{
    public function autocreation($className)
    {
        $refelection = new ReflectionClass($className);
        $construct = $refelection->getConstructor();
        if (is_null($construct)) {
            return new $className();
        }
        $parameters = $construct->getParameters();
        $dependancies = [];
        foreach ($parameters as $parameter) {
            $dependancieType = $parameter->getType();
            if ($dependancieType && !$dependancieType->isBuiltin()) {
                $name = $dependancieType->getName();
                if ($name === Request::class) {
                    $dependancies[] = ServiceContainer::getInstance()->get($name);
                } else {
                    $dependancies[] = $this->resolveClass($name);
                }
            }
        }
        return $refelection->newInstanceArgs($dependancies);
    }
    private function resolveClass($className) {
        $container = ServiceContainer::getInstance();
        if($container->has($className)){
            return $container->get($className);
        }
        return $this->autocreation($className);
    }
}
