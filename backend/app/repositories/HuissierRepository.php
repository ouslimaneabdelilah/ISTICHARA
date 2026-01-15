<?php

namespace App\Repositories;

use App\Core\Database\Database;
use App\Models\Huissier;
use Doctrine\ORM\EntityRepository;
use Doctrine\ORM\EntityManager;

class HuissierRepository
{
    private EntityRepository $repository;
    private EntityManager $entityManager;

    public function __construct()
    {
        $this->entityManager = Database::getEntityManager();
        $this->repository = $this->entityManager->getRepository(Huissier::class);
    }

    public function findAll()
    {
        return $this->repository->findAll();
    }

    public function findById($id)
    {
        return $this->repository->find($id);
    }

    public function save(Huissier $huissier)
    {
        $this->entityManager->persist($huissier);
        $this->entityManager->flush();
        return $huissier;
    }

    public function delete(Huissier $huissier)
    {
        $this->entityManager->remove($huissier);
        $this->entityManager->flush();
    }
}
