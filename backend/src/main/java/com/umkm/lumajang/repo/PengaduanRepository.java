package com.umkm.lumajang.repo;

import com.umkm.lumajang.entity.Pengaduan;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PengaduanRepository extends JpaRepository<Pengaduan, Long> {
    List<Pengaduan> findByJenis(String jenis, Sort sort);

    List<Pengaduan> findByTampilTrue(Sort sort);

    List<Pengaduan> findByJenisAndTampilTrue(String jenis, Sort sort);
}