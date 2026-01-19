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
    public function index(Request $request)
    {
        $params = $request->getQueryParams();
        $page = isset($params['page']) ? (int)$params['page'] : 1;
        $limit = isset($params['limit']) ? (int)$params['limit'] : 10;

        $paginator = $this->service->filter($params, $page, $limit);

        $data = [];
        foreach ($paginator as $h) {
            $data[] = [
                'id' => $h->getId(),
                'name' => $h->getName(),
                'type_actes' => $h->getTypesActes(),
                'experience' => $h->getAnneDesExperience(),
                'ville' => $h->getVille() ? $h->getVille()->getName() : null
            ];
        }

        return Response::json([
            'data' => $data,
            'total' => count($paginator),
            'pages' => ceil(count($paginator) / $limit),
            'current_page' => $page
        ]);
    }

    #[Route('huissiers/stats', 'get', [AdminMiddleware::class])]
    public function stats()
    {
        return Response::json($this->service->getStats());
    }

    #[Route('huissiers', 'post', [AdminMiddleware::class])]
    public function store(Request $request)
    {
        $data = $request->getBody();

        $errors = ValidatorService::validate($data, [
            'name' => 'required',
            'types_actes' => 'required'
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
