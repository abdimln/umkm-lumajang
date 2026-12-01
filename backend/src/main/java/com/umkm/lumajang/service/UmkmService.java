package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.entity.Kategori;
import com.umkm.lumajang.entity.Kecamatan;
import com.umkm.lumajang.entity.Umkm;
import com.umkm.lumajang.exception.ResourceNotFoundException;
import com.umkm.lumajang.repo.KategoriRepository;
import com.umkm.lumajang.repo.KecamatanRepository;
import com.umkm.lumajang.repo.UmkmRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UmkmService {

    private final UmkmRepository umkmRepository;
    private final KategoriRepository kategoriRepository;
    private final KecamatanRepository kecamatanRepository;

    public UmkmService(UmkmRepository umkmRepository,
                       KategoriRepository kategoriRepository,
                       KecamatanRepository kecamatanRepository) {
        this.umkmRepository = umkmRepository;
        this.kategoriRepository = kategoriRepository;
        this.kecamatanRepository = kecamatanRepository;
    }

    public List<UmkmRingkasDto> search(String q, String kecamatan, String kategori) {
        return umkmRepository
                .findAll(UmkmSpecifications.filter(q, kecamatan, kategori), Sort.by("id"))
                .stream()
                .map(UmkmMapper::toRingkas)
                .toList();
    }

    public UmkmDetailDto findById(Long id) {
        Umkm u = umkmRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("UMKM tidak ditemukan"));
        return UmkmMapper.toDetail(u);
    }

    public List<String> categories() {
        return kategoriRepository.findAllByOrderByNamaAsc().stream().map(Kategori::getNama).toList();
    }

    public List<String> districts() {
        return kecamatanRepository.findAllByOrderByNamaAsc().stream().map(Kecamatan::getNama).toList();
    }
}
