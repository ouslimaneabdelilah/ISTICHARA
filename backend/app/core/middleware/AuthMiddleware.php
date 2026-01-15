<?php

namespace App\Core\Middleware;

use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Services\JWTService;

class AuthMiddleware implements MiddlewareInterface
{
    public function handle(Request $request)
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? null;

        if (!$authHeader || !preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            Response::json(["error" => "401 Unauthorized - Missing or invalid token"], 401);
            exit;
        }

        $token = $matches[1];
        $payload = JWTService::verify($token);

        if (!$payload) {
            Response::json(["error" => "401 Unauthorized - Invalid token"], 401);
            exit;
        }
    }
}
