<?php

namespace App\Models;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'huissiers')]
class Huissier extends Personne
{
    #[ORM\Column(type: 'string', columnDefinition: "ENUM('signification', 'exécution', 'constats')")]
    private string $types_actes;

    #[ORM\ManyToOne(targetEntity: Ville::class, inversedBy: 'huissiers')]
    #[ORM\JoinColumn(name: 'id_ville', referencedColumnName: 'id', onDelete: 'SET NULL')]
    private ?Ville $ville = null;

    public function getTypesActes(): string
    {
        return $this->types_actes;
    }
    public function setTypesActes(string $type): self
    {
        $this->types_actes = $type;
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
