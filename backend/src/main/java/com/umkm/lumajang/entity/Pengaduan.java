package com.umkm.lumajang.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "pengaduan")
public class Pengaduan {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "kode_tiket", nullable = false, unique = true, length = 32)
  private String kodeTiket;

  @Column(name = "nama_pelapor", nullable = false, length = 120)
  private String namaPelapor;

  @Column(length = 120)
  private String kontak;

  @Column(nullable = false, length = 20)
  private String jenis;

  @Column(length = 80)
  private String kecamatan;

  @Column(name = "nama_umkm", length = 150)
  private String namaUmkm;

  @Column(nullable = false, length = 160)
  private String judul;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String pesan;

  @Column(nullable = false, length = 25)
  private String status = "DITERIMA";

  @Column(nullable = false)
  private boolean tampil = true;

  @Column(name = "dibuat_pada", nullable = false)
  private LocalDateTime dibuatPada = LocalDateTime.now();

  public Long getId() { return id; }
  public String getKodeTiket() { return kodeTiket; }
  public void setKodeTiket(String kodeTiket) { this.kodeTiket = kodeTiket; }
  public String getNamaPelapor() { return namaPelapor; }
  public void setNamaPelapor(String namaPelapor) { this.namaPelapor = namaPelapor; }
  public String getKontak() { return kontak; }
  public void setKontak(String kontak) { this.kontak = kontak; }
  public String getJenis() { return jenis; }
  public void setJenis(String jenis) { this.jenis = jenis; }
  public String getKecamatan() { return kecamatan; }
  public void setKecamatan(String kecamatan) { this.kecamatan = kecamatan; }
  public String getNamaUmkm() { return namaUmkm; }
  public void setNamaUmkm(String namaUmkm) { this.namaUmkm = namaUmkm; }
  public String getJudul() { return judul; }
  public void setJudul(String judul) { this.judul = judul; }
  public String getPesan() { return pesan; }
  public void setPesan(String pesan) { this.pesan = pesan; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public boolean isTampil() { return tampil; }
  public void setTampil(boolean tampil) { this.tampil = tampil; }
  public LocalDateTime getDibuatPada() { return dibuatPada; }
  public void setDibuatPada(LocalDateTime dibuatPada) { this.dibuatPada = dibuatPada; }
}