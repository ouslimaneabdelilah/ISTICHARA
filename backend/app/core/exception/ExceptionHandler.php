<?php

namespace App\Core\Exception;

use Throwable;
use Psr\Log\LoggerInterface;

class ExceptionHandler
{
    private static LoggerInterface $logger;

    public static function init(LoggerInterface $logger)
    {
        self::$logger = $logger;
    }

    public static function handle(Throwable $exception)
    {
        self::$logger->error($exception->getMessage(), [
            'file' => $exception->getFile(),
            'line' => $exception->getLine(),
            'trace' => $exception->getTraceAsString()
        ]);

        header('Content-Type: application/json');
        $code = $exception->getCode();
        $httpCode = ($code >= 400 && $code < 600) ? $code : 500;
        http_response_code($httpCode);

        echo json_encode([
            'status' => 'error',
            'message' => $exception->getMessage(),
            'code' => $httpCode
        ]);
        exit;
    }
}
