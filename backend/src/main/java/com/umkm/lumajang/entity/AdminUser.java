package com.umkm.lumajang.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "admin_user")
public class AdminUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @Column(nullable = false, length = 100)
    private String nama;

    protected AdminUser() {}

    public AdminUser(String username, String passwordHash, String nama) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.nama = nama;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getPasswordHash() { return passwordHash; }
    public String getNama() { return nama; }
}
