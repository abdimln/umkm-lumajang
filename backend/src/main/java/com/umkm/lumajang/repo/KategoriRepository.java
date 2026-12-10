package com.umkm.lumajang.repo;

import com.umkm.lumajang.entity.Kategori;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface KategoriRepository extends JpaRepository<Kategori, Long> {
    List<Kategori> findAllByOrderByNamaAsc();

    boolean existsByNamaIgnoreCase(String nama);
}
