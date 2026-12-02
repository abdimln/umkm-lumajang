package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.PengaduanRequest;
import com.umkm.lumajang.entity.Pengaduan;
import com.umkm.lumajang.service.PengaduanService;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pengaduan")
@CrossOrigin(origins = "*")
public class PengaduanController {

  private final PengaduanService service;

  public PengaduanController(PengaduanService service) {
    this.service = service;
  }

  @GetMapping
  public Map<String, List<Pengaduan>> list(@RequestParam(required = false) String jenis) {
    return Map.of("data", service.findAll(jenis));
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Map<String, Object> create(@RequestBody PengaduanRequest req) {
    Pengaduan saved = service.create(req);
    return Map.of(
        "data", saved,
        "message", "Masukan berhasil disimpan."
    );
  }
}