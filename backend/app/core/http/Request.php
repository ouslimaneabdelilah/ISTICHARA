<?php
namespace App\Core\Http;
class Request{
    readonly array $post;
    readonly array $get;
    readonly array $files;
    readonly array $server;
    public static function createFormGlobals(){
        return new self($_GET,$_POST,$_FILES,$_FILES);
    }
    public function getPath(){
        $path = trim(parse_url($this->server['METHODE_URI'],PHP_URL_PATH),"/");
        return $path;
    }

    public function getMethode(){
        return strtolower($this->server["REQUEST_METHOD"]);
    }

    public function input(string $key,$default = null){
        return $this->post[$key] ?? $this->get[$key] ?? $default;
    }

    public function all(){
        return array_merge($this->get,$this->post);
    }
}