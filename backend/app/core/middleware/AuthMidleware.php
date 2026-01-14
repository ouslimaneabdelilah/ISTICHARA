<?php

use App\Core\Http\Request;
use App\Core\Http\Response;

class AuthMidleware implements MiddlewareInterface{
    public function handle(Request $request)
    {
        if(session_status() === PHP_SESSION_NONE){
            session_start();
        }
        if(!isset($_SESSION["user_id"])){
            Response::json(["error"=>"401 Unauthorized"],401);
            exit;
        }
    }
}