<?php

namespace App\Controllers;

use App\Core\Database\Database;
use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Models\User;
use App\Core\Middleware\AuthMiddleware;
use App\Core\Middleware\AdminMiddleware;
use App\Models\Avocat;
use App\Models\Personne;
use Doctrine\ORM\EntityManager;

class AdminController
{
    private EntityManager $entityManager;

    public function __construct()
    {
        $this->entityManager = Database::getEntityManager();
    }

    #[Route('admin/users', 'get', [AuthMiddleware::class, AdminMiddleware::class])]
    public function index()
    {
        $users = $this->entityManager->getRepository(User::class)->findAll();

        $data = array_map(function ($user) {
            return [
                'id' => $user->getId(),
                'name' => $user->getName(),
                'email' => $user->getEmail(),
                'role' => $user->getRole()
            ];
        }, $users);

        return Response::json($data);
    }

    #[Route('admin/stats', 'get', [AuthMiddleware::class, AdminMiddleware::class])]
    public function stats()
    {
        $qb = $this->entityManager->createQueryBuilder();
        $qb->select('u.role, count(u.id) as count')
            ->from(User::class, 'u')
            ->groupBy('u.role');
        $roleCounts = $qb->getQuery()->getResult();

        $qbCity = $this->entityManager->createQueryBuilder();
        $qbCity->select('c.name as ville, count(a.id) as count')
            ->from(Avocat::class, 'a')
            ->join('a.ville', 'c')
            ->groupBy('c.name');
        $cityCounts = $qbCity->getQuery()->getResult();

        $qbTop = $this->entityManager->createQueryBuilder();
        $qbTop->select('a.name, a.experience')
            ->from(Avocat::class, 'a')
            ->orderBy('a.experience', 'DESC')
            ->setMaxResults(3);
        $topAvocats = $qbTop->getQuery()->getResult();

        return Response::json([
            'roles' => $roleCounts,
            'by_city' => $cityCounts,
            'top_avocats' => $topAvocats
        ]);
    }
}
