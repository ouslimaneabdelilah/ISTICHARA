<?php

namespace App\Core\Middleware;

use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Services\JWTService;

class AdminMiddleware implements MiddlewareInterface
{
    public function handle(Request $request)
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? null;

        if (!$authHeader || !preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            Response::json(["error" => "401 Unauthorized - Missing token"], 401);
            exit;
        }

        $token = $matches[1];
        $payload = JWTService::verify($token);

        if (!$payload) {
            Response::json(["error" => "401 Unauthorized - Invalid token"], 401);
            exit;
        }

        // Check if role is admin
        if (!isset($payload->role) || strtoupper($payload->role) !== 'ADMIN') {
            Response::json(['error' => '403 Forbidden - Admin only'], 403);
            exit;
        }
    }
}
