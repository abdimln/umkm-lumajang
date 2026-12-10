package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.LoginRequest;
import com.umkm.lumajang.dto.LoginResponse;
import com.umkm.lumajang.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // POST /api/auth/login  {"username":"admin","password":"..."}
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request.username(), request.password());
    }
}
