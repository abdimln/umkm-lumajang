package com.umkm.lumajang.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "produk")
public class Produk {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "umkm_id")
    private Umkm umkm;

    private String nama;
    private int harga;
    private String foto;

    protected Produk() {}

    public Produk(Umkm umkm, String nama, int harga, String foto) {
        this.umkm = umkm;
        this.nama = nama;
        this.harga = harga;
        this.foto = foto;
    }

    public Long getId() { return id; }
    public Umkm getUmkm() { return umkm; }
    public void setUmkm(Umkm umkm) { this.umkm = umkm; }
    public String getNama() { return nama; }
    public void setNama(String nama) { this.nama = nama; }
    public int getHarga() { return harga; }
    public void setHarga(int harga) { this.harga = harga; }
    public String getFoto() { return foto; }
    public void setFoto(String foto) { this.foto = foto; }
}