<?php
namespace App\Core\Container;
class ServiceContainer{
    private $services=[];
    private static ?ServiceContainer $instance=null;
    public static function getInstance(){
        if(self::$instance === null) self::$instance = new self();
        return self::$instance;
    }
    public function set($key,$object){
        $this->services[$key] = $object;
    }
    public function get($name){
        return $this->services[$name] ?? null;
    }
    public function has($name){
        return isset($this->services[$name]);
    }
}