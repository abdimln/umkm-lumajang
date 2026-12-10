package com.umkm.lumajang.repo;

import com.umkm.lumajang.entity.Umkm;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface UmkmRepository extends JpaRepository<Umkm, Long>, JpaSpecificationExecutor<Umkm> {

    @Override
    @EntityGraph(attributePaths = {"kategori", "kecamatan"})
    List<Umkm> findAll();

    @Override
    @EntityGraph(attributePaths = {"kategori", "kecamatan"})
    List<Umkm> findAll(Specification<Umkm> spec, Sort sort);

    @Override
    @EntityGraph(attributePaths = {"kategori", "kecamatan"})
    Optional<Umkm> findById(Long id);

    @EntityGraph(attributePaths = {"kategori", "kecamatan"})
    List<Umkm> findTop5ByOrderByIdDesc();

    long countByKategoriId(Long kategoriId);

    long countByKecamatanId(Long kecamatanId);
}