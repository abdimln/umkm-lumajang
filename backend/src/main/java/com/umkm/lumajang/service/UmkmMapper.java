package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.entity.Umkm;
import com.umkm.lumajang.entity.UmkmGaleri;

/** Mengubah entity menjadi DTO. Dipakai oleh layanan publik dan admin. */
final class UmkmMapper {

    private UmkmMapper() {}

    static UmkmRingkasDto toRingkas(Umkm u) {
        return new UmkmRingkasDto(
                u.getId(), u.getNama(), u.getKategori().getNama(), u.getKecamatan().getNama(),
                u.getTelepon(), u.getFoto(), new LokasiDto(u.getLat(), u.getLng()));
    }

    static UmkmDetailDto toDetail(Umkm u) {
        return new UmkmDetailDto(
                u.getId(), u.getNama(), u.getKategori().getNama(), u.getKecamatan().getNama(),
                u.getPemilik(), u.getAlamat(), u.getJamBuka(), u.getTelepon(),
                u.getDeskripsi(), u.getFoto(), new LokasiDto(u.getLat(), u.getLng()),
                u.getGaleri().stream().map(UmkmGaleri::getUrl).toList(),
                u.getProduk().stream().map(p -> new ProdukDto(p.getNama(), p.getHarga(), p.getFoto())).toList());
    }
}
