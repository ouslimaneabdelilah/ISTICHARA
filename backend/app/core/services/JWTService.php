<?php

namespace App\Core\Services;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JWTService
{
    private static string $key = '8f92b7e1d5a3c6b2e1a4d5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z'; 

    public static function generate(array $payload): string
    {
        $payload['iat'] = time();
        $payload['exp'] = time() + (60 * 60 * 24); 
        return JWT::encode($payload, self::$key, 'HS256');
    }

    public static function verify(string $token): ?object
    {
        try {
            return JWT::decode($token, new Key(self::$key, 'HS256'));
        } catch (\Throwable $e) {
            return null;
        }
    }
}
