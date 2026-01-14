<?php
namespace App\Models;
abstract class Personne{
   
    public function __construct( private ?int $id = null,private ?string $name = null,private ?int $ville_id = null)
    {
        
    }

    public function setId(int $id){
        $this->id = $id;
    }
    public function getId(){
        return $this->id;
    }
    public function setName(string $name){
        $this->name = $name;
    }
    public function getName(){
        return $this->name;
    }
    public function setVilleId(int $ville_id){
        $this->ville_id = $ville_id;
    }
    public function getVilleId(){
        return $this->ville_id;
    }
}