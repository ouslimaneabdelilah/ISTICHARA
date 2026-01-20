<?php

namespace App\Controllers;

use App\Core\Database\Database;
use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Models\Ville;
use App\Core\Middleware\AdminMiddleware;
use Doctrine\ORM\EntityManager;

class VilleController
{

    private EntityManager $entityManager;

    public function __construct()
    {
        $this->entityManager = Database::getEntityManager();
    }

    #[Route('villes', 'get')]
    public function index()
    {
        $villes = $this->entityManager->getRepository(Ville::class)->findAll();
        $data = array_map(fn(Ville $ville) => [
            'id' => $ville->getId(),
            'name' => $ville->getName()
        ], $villes);

        return Response::json($data);
    }

    #[Route('villes', 'post', [AdminMiddleware::class])]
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

    #[Route('villes/{id}', 'get')]
    public function show(int $id)
    {
        $ville = $this->entityManager->find(Ville::class, $id);
        if (!$ville) {
            return Response::json(['error' => 'Ville not found'], 404);
        }
        return Response::json(['id' => $ville->getId(), 'name' => $ville->getName()]);
    }

    #[Route('villes/{id}', 'put', [AdminMiddleware::class])]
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

    #[Route('villes/{id}', 'delete', [AdminMiddleware::class])]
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
