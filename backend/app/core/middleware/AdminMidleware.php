<?php

use App\Core\Http\Request;
use App\Core\Http\Response;

class AdminMidleware implements MiddlewareInterface{
    public function hanle(Request $request)
    {
        if(session_status() === PHP_SESSION_NONE){
            session_start();
        }
        if($_SESSION["role"] !=="Admin"){
        Response::json(['error' => '403 Admin only'], 403)->send();
            exit;
        }
    }
}