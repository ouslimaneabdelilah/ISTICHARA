<?php

use App\Models\Personne;

class Huissiers extends Personne{
    private ?string $type_actes = null;
    public function __construct(?int $id = null, ?string $name = null, ?int $ville_id = null,?string $type_actes)
    {
        parent::__construct($id, $name, $ville_id);
        $this->type_actes = $type_actes;
    }

    public function setTypeActes(string $type_actes){
        $this->type_actes = $type_actes;
    }
    public function getTypeActes(){
        return $this->type_actes;
    }
}