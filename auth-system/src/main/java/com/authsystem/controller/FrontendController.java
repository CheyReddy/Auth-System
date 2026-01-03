package com.authsystem.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class FrontendController {

    @RequestMapping(value = {
            "/login",
            "/register",
            "/forgot-password",
            "/reset-password",
            "/dashboard",
            "/explore",
            "/users"
    })
    public String forward() {
        return "forward:/index.html";
    }
}

