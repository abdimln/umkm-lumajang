package com.umkm.lumajang.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "umkm_galeri")
public class UmkmGaleri {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "umkm_id")
    private Umkm umkm;

    private String url;
    private int urutan;

    protected UmkmGaleri() {}

    public UmkmGaleri(Umkm umkm, String url, int urutan) {
        this.umkm = umkm;
        this.url = url;
        this.urutan = urutan;
    }

    public Long getId() { return id; }
    public Umkm getUmkm() { return umkm; }
    public void setUmkm(Umkm umkm) { this.umkm = umkm; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public int getUrutan() { return urutan; }
    public void setUrutan(int urutan) { this.urutan = urutan; }
}