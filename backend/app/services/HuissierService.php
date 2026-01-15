<?php

namespace App\Services;

use App\Repositories\HuissierRepository;
use App\Models\Huissier;

class HuissierService
{
    private HuissierRepository $repository;

    public function __construct()
    {
        $this->repository = new HuissierRepository();
    }

    public function getAll(): array
    {
        return $this->repository->findAll();
    }

    public function getById(int $id): ?Huissier
    {
        return $this->repository->findById($id);
    }

    public function update(int $id, array $data): ?Huissier
    {
        $huissier = $this->repository->findById($id);
        if (!$huissier) return null;

        if (isset($data['name'])) $huissier->setName($data['name']);
        if (isset($data['types_actes'])) $huissier->setTypesActes($data['types_actes']);
        if (isset($data['experience'])) $huissier->setAnneDesExperience((int)$data['experience']);
        if (isset($data['consultation_en_ligne'])) $huissier->setConsultationEnLigne((bool)$data['consultation_en_ligne']);

        if (!empty($data['ville_id'])) {
            $em = \App\Core\Database\Database::getEntityManager();
            $ville = $em->find(\App\Models\Ville::class, $data['ville_id']);
            if ($ville) {
                $huissier->setVille($ville);
            }
        }

        $this->repository->save($huissier);
        return $huissier;
    }

    public function delete(int $id): bool
    {
        $huissier = $this->repository->findById($id);
        if (!$huissier) return false;

        $this->repository->delete($huissier);
        return true;
    }
    public function create(array $data): void
    {
        $huissier = new Huissier();
        $huissier->setName($data['name']);
        // types_actes ENUM('signification', 'exécution', 'constats')
        $huissier->setTypesActes($data['types_actes'] ?? 'signification');
        $huissier->setAnneDesExperience($data['experience'] ?? 0);
        $huissier->setConsultationEnLigne(isset($data['consultation_en_ligne']) ? (bool)$data['consultation_en_ligne'] : false);

        if (!empty($data['ville_id'])) {
            $em = \App\Core\Database\Database::getEntityManager();
            $ville = $em->find(\App\Models\Ville::class, $data['ville_id']);
            if ($ville) {
                $huissier->setVille($ville);
            }
        }

        $this->repository->save($huissier);
    }
}
