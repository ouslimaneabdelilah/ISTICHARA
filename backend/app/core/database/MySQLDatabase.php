<?php

use App\Core\Database\DatabaseInterface;
use PDO;
class MysqlDataBase implements DatabaseInterface
{
    private PDO $connexion;
    private string $host = "localhost";
    private string $dbname = "db_istichara";
    private string $username = "root";
    private string $password = "";
    public static $instance = null;
    private function __construct()
    {
        try{
            $dsn = "mysql:host={$this->host};dbname={$this->dbname}";
            $this->connexion = new PDO($dsn,$this->username,$this->password);
        }catch(PDOException $e){
            echo "error in database $e";
        }
    }
    public static function getInstance(){
        if(self::$instance === null) return self::$instance = new self();
        return self::$instance;
    } 
    public function connection()
    {
        return $this->connexion;
    }
}

$db = MysqlDataBase::getInstance();
