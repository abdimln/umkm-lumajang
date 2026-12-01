package com.umkm.lumajang.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record MasterRequest(
        @NotBlank(message = "Nama wajib diisi")
        @Size(max = 50, message = "Nama maksimal 50 karakter") String nama) {}
