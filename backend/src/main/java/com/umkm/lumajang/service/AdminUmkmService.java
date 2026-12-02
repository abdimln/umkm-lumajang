package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.entity.*;
import com.umkm.lumajang.exception.BadRequestException;
import com.umkm.lumajang.exception.ResourceNotFoundException;
import com.umkm.lumajang.repo.*;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminUmkmService {

    private final UmkmRepository umkmRepository;
    private final KategoriRepository kategoriRepository;
    private final KecamatanRepository kecamatanRepository;

    public AdminUmkmService(UmkmRepository umkmRepository,
                            KategoriRepository kategoriRepository,
                            KecamatanRepository kecamatanRepository) {
        this.umkmRepository = umkmRepository;
        this.kategoriRepository = kategoriRepository;
        this.kecamatanRepository = kecamatanRepository;
    }

    public UmkmDetailDto create(UmkmRequest request) {
        Umkm umkm = new Umkm();
        apply(umkm, request);
        return UmkmMapper.toDetail(umkmRepository.save(umkm));
    }

    public UmkmDetailDto update(Long id, UmkmRequest request) {
        Umkm umkm = umkmRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("UMKM tidak ditemukan"));
        apply(umkm, request);
        return UmkmMapper.toDetail(umkm);
    }

    public void delete(Long id) {
        if (!umkmRepository.existsById(id)) {
            throw new ResourceNotFoundException("UMKM tidak ditemukan");
        }
        umkmRepository.deleteById(id);
    }

    private void apply(Umkm u, UmkmRequest r) {
        Kategori kategori = kategoriRepository.findById(r.kategoriId())
                .orElseThrow(() -> new BadRequestException("Kategori tidak ditemukan"));
        Kecamatan kecamatan = kecamatanRepository.findById(r.kecamatanId())
                .orElseThrow(() -> new BadRequestException("Kecamatan tidak ditemukan"));

        u.setNama(r.nama().trim());
        u.setKategori(kategori);
        u.setKecamatan(kecamatan);
        u.setPemilik(r.pemilik().trim());
        u.setAlamat(r.alamat().trim());
        u.setJamBuka(blank(r.jamBuka()) ? "08.00 - 17.00" : r.jamBuka().trim());
        u.setTelepon(r.telepon().trim());
        u.setDeskripsi(r.deskripsi().trim());
        u.setFoto(blank(r.foto()) ? "" : r.foto().trim());
        u.setLat(r.lat());
        u.setLng(r.lng());

        List<UmkmGaleri> galeriBaru = new ArrayList<>();
        if (r.galeri() != null) {
            int urutan = 1;
            for (String url : r.galeri()) {
                if (!blank(url)) {
                    galeriBaru.add(new UmkmGaleri(u, url.trim(), urutan++));
                }
            }
        }
        u.replaceGaleri(galeriBaru);

        List<Produk> produkBaru = new ArrayList<>();
        if (r.produk() != null) {
            for (ProdukRequest p : r.produk()) {
                produkBaru.add(new Produk(
                        u,
                        p.nama().trim(),
                        p.harga(),
                        blank(p.foto()) ? "" : p.foto().trim()
                ));
            }
        }
        u.replaceProduk(produkBaru);
    }

    private static boolean blank(String s) {
        return s == null || s.isBlank();
    }
}