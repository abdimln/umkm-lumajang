package com.umkm.lumajang.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record UmkmRequest(
        @NotBlank(message = "Nama usaha wajib diisi")
        @Size(max = 120, message = "Nama usaha maksimal 120 karakter") String nama,
        @NotNull(message = "Kategori wajib dipilih") Long kategoriId,
        @NotNull(message = "Kecamatan wajib dipilih") Long kecamatanId,
        @NotBlank(message = "Nama pemilik wajib diisi")
        @Size(max = 100, message = "Nama pemilik maksimal 100 karakter") String pemilik,
        @NotBlank(message = "Alamat wajib diisi")
        @Size(max = 255, message = "Alamat maksimal 255 karakter") String alamat,
        @Size(max = 50, message = "Jam buka maksimal 50 karakter") String jamBuka,
        @NotBlank(message = "Telepon wajib diisi")
        @Pattern(regexp = "^(\\+62|62|0)\\d{8,13}$", message = "Format telepon tidak valid (contoh: 081234567890)") String telepon,
        @NotBlank(message = "Deskripsi wajib diisi") String deskripsi,
        @Size(max = 500, message = "URL/path foto terlalu panjang")
        @Pattern(
                regexp = "^$|^(/uploads/|https?://).+",
                message = "Foto harus diawali /uploads/, http://, atau https://"
        ) String foto,
        @NotNull(message = "Latitude wajib diisi")
        @DecimalMin(value = "-90", message = "Latitude harus antara -90 dan 90")
        @DecimalMax(value = "90", message = "Latitude harus antara -90 dan 90") Double lat,
        @NotNull(message = "Longitude wajib diisi")
        @DecimalMin(value = "-180", message = "Longitude harus antara -180 dan 180")
        @DecimalMax(value = "180", message = "Longitude harus antara -180 dan 180") Double lng,
        @Size(max = 10, message = "Galeri maksimal 10 foto")
        List<
                @Size(max = 500)
                @Pattern(
                        regexp = "^$|^(/uploads/|https?://).+",
                        message = "URL/path galeri harus diawali /uploads/, http://, atau https://"
                ) String
        > galeri,
        @Size(max = 50, message = "Produk maksimal 50 item")
        List<@Valid ProdukRequest> produk) {}