package com.umkm.lumajang.dto;

public record PengaduanRequest(
    String namaPelapor,
    String kontak,
    String jenis,
    String kecamatan,
    String namaUmkm,
    String judul,
    String pesan
) {}