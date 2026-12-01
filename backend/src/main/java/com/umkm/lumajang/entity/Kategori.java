package com.umkm.lumajang.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "kategori")
public class Kategori {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String nama;

    protected Kategori() {}

    public Kategori(String nama) { this.nama = nama; }

    public Long getId() { return id; }
    public String getNama() { return nama; }
}
