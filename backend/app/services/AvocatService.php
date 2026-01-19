<?php

namespace App\Services;

use App\Repositories\AvocatRepository;
use App\Models\Avocat;


class AvocatService
{

    public function __construct(private AvocatRepository $repository) {}

    public function getAll(): array
    {
        return $this->repository->findAll();
    }

    public function getById(int $id): ?Avocat
    {
        return $this->repository->findById($id);
    }


    public function update(int $id, array $data): ?Avocat
    {
        $avocat = $this->repository->findById($id);
        if (!$avocat) return null;

        if (isset($data['name'])) $avocat->setName($data['name']);
        if (isset($data['specialite'])) $avocat->setSpecialite($data['specialite']);
        if (isset($data['consultation_en_ligne'])) $avocat->setConsultationEnLigne((bool)$data['consultation_en_ligne']);
        if (isset($data['experience'])) $avocat->setAnneDesExperience((int)$data['experience']);


        if (!empty($data['ville_id'])) {
            $em = \App\Core\Database\Database::getEntityManager();
            $ville = $em->find(\App\Models\Ville::class, $data['ville_id']);
            if ($ville) {
                $avocat->setVille($ville);
            }
        }

        $this->repository->save($avocat);
        return $avocat;
    }

    public function delete(int $id): bool
    {
        $avocat = $this->repository->findById($id);
        if (!$avocat) return false;

        $this->repository->delete($avocat);
        return true;
    }

    public function create(array $data): void
    {
        $avocat = new Avocat();
        $avocat->setName($data['name']);
        $avocat->setSpecialite($data['specialite'] ?? 'civil');
        $avocat->setConsultationEnLigne(isset($data['consultation_en_ligne']) ? (bool)$data['consultation_en_ligne'] : false);
        $avocat->setAnneDesExperience($data['experience'] ?? 0);

        if (!empty($data['ville_id'])) {
            $em = \App\Core\Database\Database::getEntityManager();
            $ville = $em->find(\App\Models\Ville::class, $data['ville_id']);
            if ($ville) {
                $avocat->setVille($ville);
            }
        }

        $this->repository->save($avocat);
    }

    public function filter(array $criteria, int $page = 1, int $limit = 10)
    {
        return $this->repository->filter($criteria, $page, $limit);
    }

    public function getStats()
    {
        return [
            'count' => $this->repository->count(),
            'by_ville' => $this->repository->countByVille(),
            'top_experience' => array_map(function ($avocat) {
                return [
                    'id' => $avocat->getId(),
                    'name' => $avocat->getName(),
                    'specialite' => $avocat->getSpecialite(),
                    'experience' => $avocat->getAnneDesExperience(),
                ];
            }, $this->repository->findTopByExperience())
        ];
    }
}
