<?php

namespace App\Controllers;

use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Services\AuthService;
use App\Core\Services\ValidatorService;

class AuthController
{
    public function __construct(private AuthService $authService) {}

    #[Route('login', 'post')]
    public function login(Request $request)
    {
        $data = $request->getBody();

        $errors = ValidatorService::validate($data, [
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if (!empty($errors)) {
            return Response::json(['errors' => $errors], 400);
        }

        $result = $this->authService->login($data['email'], $data['password']);

        if (!$result) {
            return Response::json(['error' => 'Invalid credentials'], 401);
        }

        return Response::json($result);
    }
    #[Route('register', 'post')]
    public function register(Request $request)
    {
        $data = $request->getBody();

        $errors = ValidatorService::validate($data, [
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required',
            'role' => 'required'
        ]);

        if (!empty($errors)) {
            return Response::json(['errors' => $errors], 400);
        }

        try {
            $this->authService->register($data);
            return Response::json(['message' => 'User registered successfully'], 201);
        } catch (\Exception $e) {
            return Response::json(['error' => $e->getMessage()], 400);
        }
    }
}
