package com.umkm.lumajang.dto;

import jakarta.validation.constraints.*;

public record ProdukRequest(
        @NotBlank(message = "Nama produk wajib diisi")
        @Size(max = 120, message = "Nama produk maksimal 120 karakter") String nama,
        @NotNull(message = "Harga wajib diisi")
        @Min(value = 0, message = "Harga tidak boleh negatif") Integer harga,
        @Size(max = 500, message = "URL/path foto produk terlalu panjang")
        @Pattern(
                regexp = "^$|^(/uploads/|https?://).+",
                message = "Foto produk harus diawali /uploads/, http://, atau https://"
        ) String foto) {}