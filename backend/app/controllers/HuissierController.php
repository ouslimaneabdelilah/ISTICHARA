<?php

namespace App\Controllers;

use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Services\HuissierService;
use App\Core\Middleware\AdminMiddleware;
use App\Core\Services\ValidatorService;

class HuissierController
{


    public function __construct(private HuissierService $service) {}

    #[Route('huissiers', 'get')]
    public function index()
    {
        $huissiers = $this->service->getAll();

        $data = array_map(function ($h) {
            return [
                'id' => $h->getId(),
                'name' => $h->getName(),
                'type_actes' => $h->getTypesActes(), // Changed to match model getter
                'ville' => $h->getVille() ? $h->getVille()->getName() : null
            ];
        }, $huissiers);

        return Response::json($data);
    }

    #[Route('huissiers', 'post', [AdminMiddleware::class])]
    public function store(Request $request)
    {
        $data = $request->getBody();

        $errors = ValidatorService::validate($data, [
            'name' => 'required',
            'types_actes' => 'required' // Changed 'type_actes' to 'types_actes' to match common sense (db col is types_actes), check request payload
        ]);

        if (!empty($errors)) {
            return Response::json(['errors' => $errors], 400);
        }

        try {
            $this->service->create($data);
            return Response::json(['message' => 'Huissier created successfully'], 201);
        } catch (\Exception $e) {
            return Response::json(['error' => $e->getMessage()], 400);
        }
    }

    #[Route('huissiers/{id}', 'get')]
    public function show(int $id)
    {
        $h = $this->service->getById($id);
        if (!$h) {
            return Response::json(['error' => 'Huissier not found'], 404);
        }

        return Response::json([
            'id' => $h->getId(),
            'name' => $h->getName(),
            'type_actes' => $h->getTypesActes(),
            'ville' => $h->getVille() ? $h->getVille()->getName() : null
        ]);
    }

    #[Route('huissiers/{id}', 'put', [AdminMiddleware::class])]
    public function update(int $id, Request $request)
    {
        $data = $request->getBody();
        $h = $this->service->update($id, $data);

        if (!$h) {
            return Response::json(['error' => 'Huissier not found'], 404);
        }

        return Response::json(['message' => 'Huissier updated successfully']);
    }

    #[Route('huissiers/{id}', 'delete', [AdminMiddleware::class])]
    public function destroy(int $id)
    {
        if ($this->service->delete($id)) {
            return Response::json(['message' => 'Huissier deleted successfully']);
        }
        return Response::json(['error' => 'Huissier not found'], 404);
    }
}
