<?php
namespace App\Models;
class Avocat extends Personne{
    private ?string $specialite = null;
    private ?bool $consultation_en_ligne = true;
    public function __construct(?int $id = null, ?string $name = null, ?int $ville_id = null,?string $specialite = null, ?bool $consultation_en_ligne = null)
    {
        parent::__construct($id, $name, $ville_id);
        $this->specialite = $specialite;
        $this->consultation_en_ligne  = $consultation_en_ligne;
    }

    public function setSpecialite(string $specialite){
        $this->specialite = $specialite;
    }
    public function getSpecialite(){
        return $this->specialite;
    }
    public function setConsultationEnLigne(string $consultation_en_ligne){
        $this->consultation_en_ligne = $consultation_en_ligne;
    }
    public function getConsultationEnLigne(){
        return $this->consultation_en_ligne;
    }

}