package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.LoginResponse;
import com.umkm.lumajang.entity.AdminUser;
import com.umkm.lumajang.exception.UnauthorizedException;
import com.umkm.lumajang.repo.AdminUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final AdminUserRepository repository;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthService(AdminUserRepository repository, PasswordEncoder encoder, JwtService jwtService) {
        this.repository = repository;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(String username, String password) {
        AdminUser user = repository.findByUsername(username.trim()).orElse(null);
        // Pesan sengaja sama untuk "username salah" dan "password salah" (tidak membocorkan akun)
        if (user == null || !encoder.matches(password, user.getPasswordHash())) {
            throw new UnauthorizedException("Username atau password salah");
        }
        return new LoginResponse(jwtService.generate(user), jwtService.expiresInSeconds(),
                user.getUsername(), user.getNama());
    }
}
