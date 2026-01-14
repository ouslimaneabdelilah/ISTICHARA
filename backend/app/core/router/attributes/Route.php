<?php
namespace App\Core\Router\Attributes;
use Attribute;
#[Attribute(Attribute::TARGET_METHOD)]
class Route{
    public function __construct(public string $path,public string $action,public array $middlewares = [])
    {
        
    }
}