package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.PengaduanRequest;
import com.umkm.lumajang.entity.Pengaduan;
import com.umkm.lumajang.service.PengaduanService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pengaduan")
public class PengaduanController {

    private final PengaduanService service;

    public PengaduanController(PengaduanService service) {
        this.service = service;
    }

    @GetMapping
    public Map<String, List<Pengaduan>> list(@RequestParam(required = false) String jenis) {
        return Map.of("data", service.findPublik(jenis));
    }

    @GetMapping("/admin")
    public Map<String, List<Pengaduan>> listAdmin(@RequestParam(required = false) String jenis) {
        return Map.of("data", service.findAll(jenis));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> create(@Valid @RequestBody PengaduanRequest req) {
        Pengaduan saved = service.create(req);
        return Map.of(
                "data", saved,
                "message", "Masukan berhasil disimpan."
        );
    }

    @PatchMapping("/{id}")
    public Map<String, Object> updateModerasi(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body
    ) {
        Pengaduan updated = service.updateModerasi(id, body);
        return Map.of(
                "data", updated,
                "message", "Status atau visibilitas pengaduan diperbarui."
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteOne(@PathVariable Long id) {
        service.deleteById(id);
    }

    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAll() {
        service.deleteAll();
    }
}