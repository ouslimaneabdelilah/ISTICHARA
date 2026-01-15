<?php

namespace App\Core\Services;

class ValidatorService
{
    public static function validate(array $data, array $rules): array
    {
        $errors = [];

        foreach ($rules as $field => $rule) {
            $value = $data[$field] ?? null;
            $constraints = explode('|', $rule);

            foreach ($constraints as $constraint) {
                if ($constraint === 'required' && empty($value)) {
                    $errors[$field] = "The $field field is required.";
                }
                if ($constraint === 'email' && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
                    $errors[$field] = "The $field must be a valid email address.";
                }
            }
        }

        return $errors;
    }
}
