package com.umkm.lumajang.dto;

import java.util.List;

public record StatsDto(
        long totalUmkm, long totalProduk, long totalKategori, long totalKecamatan,
        List<CountDto> perKategori, List<CountDto> perKecamatan,
        List<UmkmRingkasDto> terbaru) {}
