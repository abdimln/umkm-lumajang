package com.umkm.lumajang.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "kecamatan")
public class Kecamatan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String nama;

    protected Kecamatan() {}

    public Kecamatan(String nama) { this.nama = nama; }

    public Long getId() { return id; }
    public String getNama() { return nama; }
}
