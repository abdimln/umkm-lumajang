package com.umkm.lumajang.service;

import com.umkm.lumajang.dto.PengaduanRequest;
import com.umkm.lumajang.entity.Pengaduan;
import com.umkm.lumajang.repo.PengaduanRepository;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class PengaduanService {

  private final PengaduanRepository repo;

  public PengaduanService(PengaduanRepository repo) {
    this.repo = repo;
  }

  public List<Pengaduan> findAll(String jenis) {
    Sort sort = Sort.by(Sort.Direction.DESC, "dibuatPada");
    if (jenis != null && !jenis.isBlank() && !"SEMUA".equalsIgnoreCase(jenis)) {
      return repo.findByJenis(jenis.trim().toUpperCase(), sort);
    }
    return repo.findAll(sort);
  }

  public Pengaduan create(PengaduanRequest req) {
    if (req == null
        || req.namaPelapor() == null || req.namaPelapor().isBlank()
        || req.judul() == null || req.judul().isBlank()
        || req.pesan() == null || req.pesan().isBlank()) {
      throw new IllegalArgumentException("Nama pelapor, judul, dan detail masukan wajib diisi.");
    }

    String rawJenis = req.jenis() == null ? "SARAN" : req.jenis().trim().toUpperCase();
    String jenisFix = switch (rawJenis) {
      case "PENGADUAN", "KRITIK", "SARAN" -> rawJenis;
      default -> "SARAN";
    };

    String prefix = switch (jenisFix) {
      case "PENGADUAN" -> "ADU";
      case "KRITIK" -> "KRT";
      default -> "SRN";
    };

    String tgl = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
    int acak = ThreadLocalRandom.current().nextInt(100, 999);

    Pengaduan item = new Pengaduan();
    item.setKodeTiket(prefix + "-" + tgl + "-" + acak);
    item.setNamaPelapor(req.namaPelapor().trim());
    item.setKontak(req.kontak() == null || req.kontak().isBlank() ? null : req.kontak().trim());
    item.setJenis(jenisFix);
    item.setKecamatan(req.kecamatan() == null || req.kecamatan().isBlank() ? null : req.kecamatan().trim());
    item.setNamaUmkm(req.namaUmkm() == null || req.namaUmkm().isBlank() ? null : req.namaUmkm().trim());
    item.setJudul(req.judul().trim());
    item.setPesan(req.pesan().trim());

    return repo.save(item);
  }
}