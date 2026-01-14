<?php
namespace App\Core\Database;

use Doctrine\DBAL\DriverManager;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\ORMSetup;

class Database {
    private static ?EntityManager $entityManager = null;

    public static function getEntityManager(): EntityManager {
        if (self::$entityManager === null) {
            $paths = [dirname(__DIR__) . '/models'];
            $isDevMode = true;

            $dbParams = [
                'driver'   => 'pdo_mysql',
                'user'     => 'root',
                'password' => 'db_istichara',
                'dbname'   => 'db_istichara',
            ];

            $config = ORMSetup::createAttributeMetadataConfiguration($paths, $isDevMode);
            $connection = DriverManager::getConnection($dbParams, $config);

            self::$entityManager = new EntityManager($connection, $config);
        }

        return self::$entityManager;
    }
}