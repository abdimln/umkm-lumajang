package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.CountDto;
import com.umkm.lumajang.dto.StatsDto;
import com.umkm.lumajang.repo.KategoriRepository;
import com.umkm.lumajang.repo.KecamatanRepository;
import com.umkm.lumajang.repo.ProdukRepository;
import com.umkm.lumajang.repo.UmkmRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Angka ringkasan untuk dasbor admin. */
@Service
@Transactional(readOnly = true)
public class AdminStatsService {

    private final UmkmRepository umkmRepository;
    private final ProdukRepository produkRepository;
    private final KategoriRepository kategoriRepository;
    private final KecamatanRepository kecamatanRepository;

    public AdminStatsService(UmkmRepository umkmRepository, ProdukRepository produkRepository,
                             KategoriRepository kategoriRepository, KecamatanRepository kecamatanRepository) {
        this.umkmRepository = umkmRepository;
        this.produkRepository = produkRepository;
        this.kategoriRepository = kategoriRepository;
        this.kecamatanRepository = kecamatanRepository;
    }

    public StatsDto stats() {
        List<CountDto> perKategori = kategoriRepository.findAllByOrderByNamaAsc().stream()
                .map(k -> new CountDto(k.getNama(), umkmRepository.countByKategoriId(k.getId()))).toList();
        List<CountDto> perKecamatan = kecamatanRepository.findAllByOrderByNamaAsc().stream()
                .map(k -> new CountDto(k.getNama(), umkmRepository.countByKecamatanId(k.getId()))).toList();

        return new StatsDto(
                umkmRepository.count(), produkRepository.count(),
                kategoriRepository.count(), kecamatanRepository.count(),
                perKategori, perKecamatan,
                umkmRepository.findTop5ByOrderByIdDesc().stream().map(UmkmMapper::toRingkas).toList());
    }
}
