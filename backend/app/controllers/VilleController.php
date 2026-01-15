<?php

namespace App\Controllers;

use App\Core\Database\Database;
use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Models\City;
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
        $cities = $this->entityManager->getRepository(City::class)->findAll();
        $data = array_map(fn(City $city) => [
            'id' => $city->getId(),
            'name' => $city->getName()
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

        $city = new City($data['name']);
        $this->entityManager->persist($city);
        $this->entityManager->flush();

        return Response::json(['id' => $city->getId(), 'name' => $city->getName()], 201);
    }

    #[Route('cities/{id}', 'get')]
    public function show(int $id)
    {
        $city = $this->entityManager->find(City::class, $id);
        if (!$city) {
            return Response::json(['error' => 'City not found'], 404);
        }
        return Response::json(['id' => $city->getId(), 'name' => $city->getName()]);
    }

    #[Route('cities/{id}', 'put', [AuthMiddleware::class])]
    public function update(Request $request, int $id)
    {
        $city = $this->entityManager->find(City::class, $id);
        if (!$city) {
            return Response::json(['error' => 'City not found'], 404);
        }

        $data = $request->getBody();
        if (!empty($data['name'])) {
            $city->setName($data['name']);
            $this->entityManager->flush();
        }

        return Response::json(['id' => $city->getId(), 'name' => $city->getName()]);
    }

    #[Route('cities/{id}', 'delete', [AuthMiddleware::class])]
    public function destroy(int $id)
    {
        $city = $this->entityManager->find(City::class, $id);
        if (!$city) {
            return Response::json(['error' => 'City not found'], 404);
        }

        $this->entityManager->remove($city);
        $this->entityManager->flush();

        return Response::json(['message' => 'City deleted']);
    }
}
