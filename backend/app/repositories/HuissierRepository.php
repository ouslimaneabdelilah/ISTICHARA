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

    public function filter(array $criteria, int $page = 1, int $limit = 10)
    {
        $qb = $this->repository->createQueryBuilder('h');

        if (!empty($criteria['name'])) {
            $qb->andWhere('h.name LIKE :name')
                ->setParameter('name', '%' . $criteria['name'] . '%');
        }

        if (!empty($criteria['types_actes'])) {
            $qb->andWhere('h.types_actes = :types_actes')
                ->setParameter('types_actes', $criteria['types_actes']);
        }

        if (!empty($criteria['ville_id'])) {
            $qb->andWhere('h.ville = :ville_id')
                ->setParameter('ville_id', $criteria['ville_id']);
        }

        if (!empty($criteria['experience'])) {
            $qb->andWhere('h.anne_des_experience >= :experience')
                ->setParameter('experience', (int)$criteria['experience']);
        }

        if ($page < 1) $page = 1;
        $qb->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit);

        return new \Doctrine\ORM\Tools\Pagination\Paginator($qb);
    }

    public function count()
    {
        return $this->repository->count([]);
    }

    public function countByVille()
    {
        $qb = $this->repository->createQueryBuilder('h')
            ->select('v.name as ville, COUNT(h.id) as count')
            ->leftJoin('h.ville', 'v')
            ->groupBy('v.name');

        return $qb->getQuery()->getResult();
    }
    public function delete(Huissier $huissier)
    {
        $this->entityManager->remove($huissier);
        $this->entityManager->flush();
    }
}
