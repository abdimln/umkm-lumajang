package com.umkm.lumajang.dto;

import java.util.List;

/** Data lengkap untuk halaman Profil UMKM. */
public record UmkmDetailDto(
        Long id, String nama, String kategori, String kecamatan,
        String pemilik, String alamat, String jamBuka, String telepon,
        String deskripsi, String foto, LokasiDto lokasi,
        List<String> galeri, List<ProdukDto> produk) {}
