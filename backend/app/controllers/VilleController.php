<?php

namespace App\Controllers;

use App\Core\Database\Database;
use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Models\Ville;
use App\Core\Middleware\AuthMiddleware;
use Doctrine\ORM\EntityManager;

class VilleController
{

    public function __construct(private EntityManager $entityManager)
    {
    }

    #[Route('cities', 'get')]
    public function index()
    {
        $cities = $this->entityManager->getRepository(Ville::class)->findAll();
        $data = array_map(fn(Ville $ville) => [
            'id' => $ville->getId(),
            'name' => $ville->getName()
        ], $cities);

        return Response::json($data);
    }

    #[Route('cities', 'post', [AuthMiddleware::class])]
    public function store(Request $request)
    {
        $data = $request->getBody();
        if (empty($data['name'])) {
            return Response::json(['error' => 'Name is required'], 400);
        }

        $ville = new Ville($data['name']);
        $this->entityManager->persist($ville);
        $this->entityManager->flush();

        return Response::json(['id' => $ville->getId(), 'name' => $ville->getName()], 201);
    }

    #[Route('cities/{id}', 'get')]
    public function show(int $id)
    {
        $ville = $this->entityManager->find(Ville::class, $id);
        if (!$ville) {
            return Response::json(['error' => 'Ville not found'], 404);
        }
        return Response::json(['id' => $ville->getId(), 'name' => $ville->getName()]);
    }

    #[Route('cities/{id}', 'put', [AuthMiddleware::class])]
    public function update(Request $request, int $id)
    {
        $ville = $this->entityManager->find(Ville::class, $id);
        if (!$ville) {
            return Response::json(['error' => 'Ville not found'], 404);
        }

        $data = $request->getBody();
        if (!empty($data['name'])) {
            $ville->setName($data['name']);
            $this->entityManager->flush();
        }

        return Response::json(['id' => $ville->getId(), 'name' => $ville->getName()]);
    }

    #[Route('cities/{id}', 'delete', [AuthMiddleware::class])]
    public function destroy(int $id)
    {
        $ville = $this->entityManager->find(Ville::class, $id);
        if (!$ville) {
            return Response::json(['error' => 'Ville not found'], 404);
        }

        $this->entityManager->remove($ville);
        $this->entityManager->flush();

        return Response::json(['message' => 'Ville deleted']);
    }
}
