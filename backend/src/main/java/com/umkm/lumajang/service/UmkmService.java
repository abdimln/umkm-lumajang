package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.entity.Kategori;
import com.umkm.lumajang.entity.Kecamatan;
import com.umkm.lumajang.entity.Umkm;
import com.umkm.lumajang.exception.ResourceNotFoundException;
import com.umkm.lumajang.repo.KategoriRepository;
import com.umkm.lumajang.repo.KecamatanRepository;
import com.umkm.lumajang.repo.UmkmRepository;
import java.util.Comparator;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UmkmService {

    private static final double EARTH_RADIUS_KM = 6371.0;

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

    public List<UmkmRingkasDto> findNearby(double lat, double lng, double radiusKm) {
        double maxRadius = radiusKm > 0 ? radiusKm : 10.0;
        return umkmRepository.findAll().stream()
                .filter(u -> u.getLat() != 0.0 || u.getLng() != 0.0)
                .map(u -> new DistanceHolder(u, distanceKm(lat, lng, u.getLat(), u.getLng())))
                .filter(h -> h.km <= maxRadius)
                .sorted(Comparator.comparingDouble(h -> h.km))
                .map(h -> UmkmMapper.toRingkas(h.umkm))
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

    private static double distanceKm(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return EARTH_RADIUS_KM * c;
    }

    private record DistanceHolder(Umkm umkm, double km) {}
}