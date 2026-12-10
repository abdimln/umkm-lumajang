package com.umkm.lumajang.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PengaduanRequest(
        @NotBlank(message = "Nama pelapor wajib diisi")
        @Size(max = 120, message = "Nama pelapor maksimal 120 karakter")
        String namaPelapor,

        @Size(max = 120, message = "Kontak maksimal 120 karakter")
        String kontak,

        @Size(max = 20, message = "Jenis maksimal 20 karakter")
        String jenis,

        @Size(max = 80, message = "Kecamatan maksimal 80 karakter")
        String kecamatan,

        @Size(max = 150, message = "Nama UMKM maksimal 150 karakter")
        String namaUmkm,

        @NotBlank(message = "Judul wajib diisi")
        @Size(max = 160, message = "Judul maksimal 160 karakter")
        String judul,

        @NotBlank(message = "Detail masukan wajib diisi")
        String pesan
) {}