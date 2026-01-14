<?php
use App\Core\Http\Request;

interface MiddlewareInterface{
    public function hanle(Request $request);
}