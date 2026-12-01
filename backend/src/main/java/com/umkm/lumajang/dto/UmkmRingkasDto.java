package com.umkm.lumajang.dto;

/** Data ringkas untuk kartu di Beranda dan penanda peta. */
public record UmkmRingkasDto(
        Long id, String nama, String kategori, String kecamatan,
        String telepon, String foto, LokasiDto lokasi) {}
