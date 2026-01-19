<?php

namespace App\Repositories;

use App\Core\Database\Database;
use App\Models\Avocat;
use Doctrine\ORM\EntityRepository;
use Doctrine\ORM\EntityManager;

class AvocatRepository
{
    private EntityRepository $repository;
    private EntityManager $entityManager;

    public function __construct()
    {
        $this->entityManager = Database::getEntityManager();
        $this->repository = $this->entityManager->getRepository(Avocat::class);
    }

    public function findAll()
    {
        return $this->repository->findAll();
    }

    public function findById($id)
    {
        return $this->repository->find($id);
    }

    public function save(Avocat $avocat)
    {
        $this->entityManager->persist($avocat);
        $this->entityManager->flush();
        return $avocat;
    }

    public function delete(Avocat $avocat)
    {
        $this->entityManager->remove($avocat);
        $this->entityManager->flush();
    }

    public function filter(array $criteria, int $page = 1, int $limit = 10)
    {
        $qb = $this->repository->createQueryBuilder('a');

        if (!empty($criteria['name'])) {
            $qb->andWhere('a.name LIKE :name')
                ->setParameter('name', '%' . $criteria['name'] . '%');
        }

        if (!empty($criteria['specialite'])) {
            $qb->andWhere('a.specialite = :specialite')
                ->setParameter('specialite', $criteria['specialite']);
        }

        if (!empty($criteria['ville_id'])) {
            $qb->andWhere('a.ville = :ville_id')
                ->setParameter('ville_id', $criteria['ville_id']);
        }

        if (!empty($criteria['experience'])) {
            $qb->andWhere('a.anne_des_experience >= :experience')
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
        $qb = $this->repository->createQueryBuilder('a')
            ->select('v.name as ville, COUNT(a.id) as count')
            ->leftJoin('a.ville', 'v')
            ->groupBy('v.name');

        return $qb->getQuery()->getResult();
    }

    public function findTopByExperience(int $limit = 3)
    {
        return $this->repository->findBy([], ['anne_des_experience' => 'DESC'], $limit);
    }
}
