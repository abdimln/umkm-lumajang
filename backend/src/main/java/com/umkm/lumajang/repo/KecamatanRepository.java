package com.umkm.lumajang.repo;

import com.umkm.lumajang.entity.Kecamatan;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface KecamatanRepository extends JpaRepository<Kecamatan, Long> {
    List<Kecamatan> findAllByOrderByNamaAsc();

    boolean existsByNamaIgnoreCase(String nama);
}
