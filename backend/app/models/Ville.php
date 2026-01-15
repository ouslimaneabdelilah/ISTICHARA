<?php

namespace App\Models;


use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;

#[ORM\Entity]
#[ORM\Table(name: 'villes')]
class Ville
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private int $id;

    #[ORM\Column(type: 'string', length: 50)]
    private string $name;

    #[ORM\OneToMany(targetEntity: Avocat::class, mappedBy: 'ville')]
    private Collection $avocats;

    #[ORM\OneToMany(targetEntity: Huissier::class, mappedBy: 'ville')]
    private Collection $huissiers;

    public function __construct()
    {
        $this->avocats = new ArrayCollection();
        $this->huissiers = new ArrayCollection();
    }

    public function getId(): int
    {
        return $this->id;
    }
    public function getName(): string
    {
        return $this->name;
    }
    public function setName(string $name): self
    {
        $this->name = $name;
        return $this;
    }
    public function getAvocats(): Collection
    {
        return $this->avocats;
    }
    public function getHuissiers(): Collection
    {
        return $this->huissiers;
    }
}
