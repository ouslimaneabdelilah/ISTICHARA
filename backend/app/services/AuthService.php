<?php

namespace App\Services;

use App\Core\Services\JWTService;
use App\Models\User;
use App\Repositories\UserRepository;

class AuthService
{

    public function __construct(private UserRepository $userRepository,private User $user)
    {
    }

    public function login(string $email, string $password): ?array
    {
        $user = $this->userRepository->findByEmail($email);

        if (!$user || !password_verify($password, $user->getPassword())) {
            return null;
        }

        $token = JWTService::generate([
            'id' => $user->getId(),
            'email' => $user->getEmail(),
            'role' => $user->getRole()
        ]);

        return [
            'token' => $token,
            'user' => [
                'id' => $user->getId(),
                'name' => $user->getName(),
                'email' => $user->getEmail(),
                'role' => $user->getRole()
            ]
        ];
    }
    public function register(array $data): void
    {
        if ($this->userRepository->findByEmail($data['email'])) {
            throw new \Exception("Email already exists");
        }

        $this->user->setName($data['name']);
        $this->user->setEmail($data['email']);
        $this->user->setPassword(password_hash($data['password'], PASSWORD_BCRYPT));
        $this->user->setRole($data['role'] ?? 'admin'); 

        $this->userRepository->save($this->user);
    }
}
