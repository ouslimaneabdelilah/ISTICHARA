<?php

namespace App\Controllers;

use App\Core\Http\Request;
use App\Core\Http\Response;
use App\Core\Router\Attributes\Route;
use App\Services\AvocatService;
use App\Core\Middleware\AdminMiddleware;
use App\Core\Services\ValidatorService;

class AvocatController
{

    public function __construct(private AvocatService $service) {}

    #[Route('avocats', 'get')]
    public function index(Request $request)
    {
        $params = $request->getQueryParams();
        $avocats = $this->service->filter($params);

        $data = array_map(function ($avocat) {
            return [
                'id' => $avocat->getId(),
                'name' => $avocat->getName(),
                'experience' => $avocat->getAnneDesExperience(), // Changed from getExperience to match model
                'specialite' => $avocat->getSpecialite(),
                'consultation_en_ligne' => $avocat->isConsultationEnLigne(), // Changed from getConsultationEnLigne if bool getter
                'ville' => $avocat->getVille() ? $avocat->getVille()->getName() : null
            ];
        }, $avocats);

        return Response::json($data);
    }

    #[Route('avocats', 'post', [AdminMiddleware::class])]
    public function store(Request $request)
    {
        $data = $request->getBody();

        $errors = ValidatorService::validate($data, [
            'name' => 'required',
            'specialite' => 'required'
        ]);

        if (!empty($errors)) {
            return Response::json(['errors' => $errors], 400);
        }

        try {
            $this->service->create($data);
            return Response::json(['message' => 'Avocat created successfully'], 201);
        } catch (\Exception $e) {
            return Response::json(['error' => $e->getMessage()], 400);
        }
    }

    #[Route('avocats/{id}', 'get')]
    public function show(int $id)
    {
        $avocat = $this->service->getById($id);
        if (!$avocat) {
            return Response::json(['error' => 'Avocat not found'], 404);
        }

        return Response::json([
            'id' => $avocat->getId(),
            'name' => $avocat->getName(),
            'experience' => $avocat->getAnneDesExperience(),
            'specialite' => $avocat->getSpecialite(),
            'consultation_en_ligne' => $avocat->isConsultationEnLigne(),
            'ville' => $avocat->getVille() ? $avocat->getVille()->getName() : null
        ]);
    }

    #[Route('avocats/{id}', 'put', [AdminMiddleware::class])]
    public function update(int $id, Request $request)
    {
        $data = $request->getBody();
        $avocat = $this->service->update($id, $data);

        if (!$avocat) {
            return Response::json(['error' => 'Avocat not found'], 404);
        }

        return Response::json(['message' => 'Avocat updated successfully']);
    }

    #[Route('avocats/{id}', 'delete', [AdminMiddleware::class])]
    public function destroy(int $id)
    {
        if ($this->service->delete($id)) {
            return Response::json(['message' => 'Avocat deleted successfully']);
        }
        return Response::json(['error' => 'Avocat not found'], 404);
    }
}
