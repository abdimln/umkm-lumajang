package com.umkm.lumajang.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "umkm")
public class Umkm {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nama;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "kategori_id")
    private Kategori kategori;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "kecamatan_id")
    private Kecamatan kecamatan;

    private String pemilik;
    private String alamat;

    @Column(name = "jam_buka")
    private String jamBuka;

    private String telepon;
    private String deskripsi;
    private String foto;
    private double lat;
    private double lng;

    @OneToMany(mappedBy = "umkm", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("urutan ASC, id ASC")
    private List<UmkmGaleri> galeri = new ArrayList<>();

    @OneToMany(mappedBy = "umkm", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC")
    private List<Produk> produk = new ArrayList<>();

    public Umkm() {}

    public Long getId() { return id; }
    public String getNama() { return nama; }
    public Kategori getKategori() { return kategori; }
    public Kecamatan getKecamatan() { return kecamatan; }
    public String getPemilik() { return pemilik; }
    public String getAlamat() { return alamat; }
    public String getJamBuka() { return jamBuka; }
    public String getTelepon() { return telepon; }
    public String getDeskripsi() { return deskripsi; }
    public String getFoto() { return foto; }
    public double getLat() { return lat; }
    public double getLng() { return lng; }
    public List<UmkmGaleri> getGaleri() { return galeri; }
    public List<Produk> getProduk() { return produk; }

    public void setNama(String nama) { this.nama = nama; }
    public void setKategori(Kategori kategori) { this.kategori = kategori; }
    public void setKecamatan(Kecamatan kecamatan) { this.kecamatan = kecamatan; }
    public void setPemilik(String pemilik) { this.pemilik = pemilik; }
    public void setAlamat(String alamat) { this.alamat = alamat; }
    public void setJamBuka(String jamBuka) { this.jamBuka = jamBuka; }
    public void setTelepon(String telepon) { this.telepon = telepon; }
    public void setDeskripsi(String deskripsi) { this.deskripsi = deskripsi; }
    public void setFoto(String foto) { this.foto = foto; }
    public void setLat(double lat) { this.lat = lat; }
    public void setLng(double lng) { this.lng = lng; }

    public void replaceGaleri(List<UmkmGaleri> items) {
        this.galeri.clear();
        if (items != null) {
            for (UmkmGaleri g : items) {
                g.setUmkm(this);
                this.galeri.add(g);
            }
        }
    }

    public void replaceProduk(List<Produk> items) {
        this.produk.clear();
        if (items != null) {
            for (Produk p : items) {
                p.setUmkm(this);
                this.produk.add(p);
            }
        }
    }
}