<?php

namespace App\Models;

use Doctrine\ORM\Mapping as ORM;

#[ORM\MappedSuperclass]
abstract class Personne
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    protected int $id;

    #[ORM\Column(type: 'string', length: 50)]
    protected string $name;

    #[ORM\Column(type: 'integer')]
    protected int $anne_des_experience;

    #[ORM\Column(type: 'boolean', options: ['default' => true])]
    protected bool $consultation_en_ligne = true;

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
    public function getAnneDesExperience(): int
    {
        return $this->anne_des_experience;
    }
    public function setAnneDesExperience(int $exp): self
    {
        $this->anne_des_experience = $exp;
        return $this;
    }
    public function isConsultationEnLigne(): bool
    {
        return $this->consultation_en_ligne;
    }
    public function setConsultationEnLigne(bool $status): self
    {
        $this->consultation_en_ligne = $status;
        return $this;
    }
}
