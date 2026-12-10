package com.umkm.lumajang.config;

import com.umkm.lumajang.entity.AdminUser;
import com.umkm.lumajang.repo.AdminUserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Membuat akun admin pertama bila tabel admin_user masih kosong. */
@Component
public class AdminSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminSeeder.class);

    private final AdminUserRepository repository;
    private final PasswordEncoder encoder;
    private final String username;
    private final String password;
    private final String nama;

    public AdminSeeder(AdminUserRepository repository, PasswordEncoder encoder,
                       @Value("${app.admin.username}") String username,
                       @Value("${app.admin.password}") String password,
                       @Value("${app.admin.nama}") String nama) {
        this.repository = repository;
        this.encoder = encoder;
        this.username = username;
        this.password = password;
        this.nama = nama;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (repository.count() > 0) return;
        repository.save(new AdminUser(username, encoder.encode(password), nama));
        log.warn("Akun admin pertama dibuat: username='{}'. Segera pastikan password kuat (env ADMIN_PASSWORD).", username);
    }
}
