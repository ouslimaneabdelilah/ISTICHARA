<?php

namespace App\Core\Http;

class Request
{
    public function __construct(
        public readonly array $get,
        public readonly array $post,
        public readonly array $files,
        public readonly array $server
    ) {}

    public static function createFormGlobals()
    {
        $post = $_POST;
        if (str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
            $input = json_decode(file_get_contents('php://input'), true);
            if (is_array($input)) {
                $post = array_merge($post, $input);
            }
        }
        return new self($_GET, $post, $_FILES, $_SERVER);
    }
    public function getPath()
    {
        $path = $this->server['REQUEST_URI'] ?? '/';
        $path = parse_url($path, PHP_URL_PATH);
        return trim($path, "/") ?: '/';
    }

    public function getMethode()
    {
        return strtolower($this->server["REQUEST_METHOD"]);
    }

    public function input(string $key, $default = null)
    {
        return $this->post[$key] ?? $this->get[$key] ?? $default;
    }

    public function all()
    {
        return array_merge($this->get, $this->post);
    }

    public function getBody()
    {
        return $this->post;
    }

    public function getQueryParams()
    {
        return $this->get;
    }
}
