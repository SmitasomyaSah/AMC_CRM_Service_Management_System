package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.User;
import com.example.amc_crm_system.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public String login(@RequestParam String email,
                        @RequestParam String password) {
        return authService.login(email, password);
    }

    @GetMapping("/technicians")
    public List<User> getAllTechnicians(){
        return authService.getAllTechnicians();
    }
}