<?php
namespace App\Core\Http;

class Response
{
    public function __construct(
        private string $content = '',
        private int $statusCode = 200,
        private array $headers = [],
    ) {}
    public function send()
    {
        if (!headers_sent()) {
            http_response_code($this->statusCode);
            foreach ($this->headers as $name => $value) {
                header("$name:$value");
            }
            echo $this->content;
        }
    }
    public static function json(array $data, int $status = 200)
    {
        return new self(json_encode($data), $status, ['Content-Type' => 'application/json']);
    }
}
