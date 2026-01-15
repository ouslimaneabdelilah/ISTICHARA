<?php

namespace App\Models;


use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'avocats')]
class Avocat extends Personne
{
    #[ORM\Column(type: 'string', columnDefinition: "ENUM('Droit pénal', 'civil', 'famille', 'affaires')")]
    private string $specialite;

    #[ORM\ManyToOne(targetEntity: Ville::class, inversedBy: 'avocats')]
    #[ORM\JoinColumn(name: 'id_ville', referencedColumnName: 'id', onDelete: 'SET NULL')]
    private ?Ville $ville = null;

    public function getSpecialite(): string
    {
        return $this->specialite;
    }
    public function setSpecialite(string $specialite): self
    {
        $this->specialite = $specialite;
        return $this;
    }
    public function getVille(): ?Ville
    {
        return $this->ville;
    }
    public function setVille(?Ville $ville): self
    {
        $this->ville = $ville;
        return $this;
    }
}
