package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.MasterItemDto;
import com.umkm.lumajang.entity.Kategori;
import com.umkm.lumajang.entity.Kecamatan;
import com.umkm.lumajang.exception.ConflictException;
import com.umkm.lumajang.exception.ResourceNotFoundException;
import com.umkm.lumajang.repo.KategoriRepository;
import com.umkm.lumajang.repo.KecamatanRepository;
import com.umkm.lumajang.repo.UmkmRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Kelola data master: kategori & kecamatan. */
@Service
@Transactional
public class AdminMasterService {

    private final KategoriRepository kategoriRepository;
    private final KecamatanRepository kecamatanRepository;
    private final UmkmRepository umkmRepository;

    public AdminMasterService(KategoriRepository kategoriRepository,
                              KecamatanRepository kecamatanRepository,
                              UmkmRepository umkmRepository) {
        this.kategoriRepository = kategoriRepository;
        this.kecamatanRepository = kecamatanRepository;
        this.umkmRepository = umkmRepository;
    }

    // ---- Kategori ----
    @Transactional(readOnly = true)
    public List<MasterItemDto> listKategori() {
        return kategoriRepository.findAllByOrderByNamaAsc().stream()
                .map(k -> new MasterItemDto(k.getId(), k.getNama(), umkmRepository.countByKategoriId(k.getId())))
                .toList();
    }

    public MasterItemDto createKategori(String nama) {
        String clean = nama.trim();
        if (kategoriRepository.existsByNamaIgnoreCase(clean)) {
            throw new ConflictException("Kategori \"" + clean + "\" sudah ada");
        }
        Kategori saved = kategoriRepository.save(new Kategori(clean));
        return new MasterItemDto(saved.getId(), saved.getNama(), 0);
    }

    public void deleteKategori(Long id) {
        if (!kategoriRepository.existsById(id)) throw new ResourceNotFoundException("Kategori tidak ditemukan");
        long dipakai = umkmRepository.countByKategoriId(id);
        if (dipakai > 0) throw new ConflictException("Kategori masih dipakai " + dipakai + " UMKM");
        kategoriRepository.deleteById(id);
    }

    // ---- Kecamatan ----
    @Transactional(readOnly = true)
    public List<MasterItemDto> listKecamatan() {
        return kecamatanRepository.findAllByOrderByNamaAsc().stream()
                .map(k -> new MasterItemDto(k.getId(), k.getNama(), umkmRepository.countByKecamatanId(k.getId())))
                .toList();
    }

    public MasterItemDto createKecamatan(String nama) {
        String clean = nama.trim();
        if (kecamatanRepository.existsByNamaIgnoreCase(clean)) {
            throw new ConflictException("Kecamatan \"" + clean + "\" sudah ada");
        }
        Kecamatan saved = kecamatanRepository.save(new Kecamatan(clean));
        return new MasterItemDto(saved.getId(), saved.getNama(), 0);
    }

    public void deleteKecamatan(Long id) {
        if (!kecamatanRepository.existsById(id)) throw new ResourceNotFoundException("Kecamatan tidak ditemukan");
        long dipakai = umkmRepository.countByKecamatanId(id);
        if (dipakai > 0) throw new ConflictException("Kecamatan masih dipakai " + dipakai + " UMKM");
        kecamatanRepository.deleteById(id);
    }
}
