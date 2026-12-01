package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.service.AdminStatsService;
import com.umkm.lumajang.service.AdminUmkmService;
import com.umkm.lumajang.service.UmkmService;
import jakarta.validation.Valid;
import java.nio.charset.StandardCharsets;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Endpoint khusus admin (wajib token): dasbor + kelola UMKM. */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminUmkmService umkmService;
    private final AdminStatsService statsService;
    private final UmkmService publicUmkmService;

    public AdminController(
            AdminUmkmService umkmService,
            AdminStatsService statsService,
            UmkmService publicUmkmService
    ) {
        this.umkmService = umkmService;
        this.statsService = statsService;
        this.publicUmkmService = publicUmkmService;
    }

    @GetMapping("/stats")
    public StatsDto stats() {
        return statsService.stats();
    }

    @PostMapping("/umkm")
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse<UmkmDetailDto> create(@Valid @RequestBody UmkmRequest request) {
        return new ItemResponse<>(umkmService.create(request));
    }

    @PutMapping("/umkm/{id}")
    public ItemResponse<UmkmDetailDto> update(@PathVariable Long id, @Valid @RequestBody UmkmRequest request) {
        return new ItemResponse<>(umkmService.update(id, request));
    }

    @DeleteMapping("/umkm/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        umkmService.delete(id);
    }

    @GetMapping("/umkm/export.csv")
    public ResponseEntity<byte[]> exportUmkmCsv() {
        List<UmkmRingkasDto> items = publicUmkmService.search(null, null, null);

        StringBuilder sb = new StringBuilder();
        sb.append("ID,Nama,Kategori,Kecamatan,Telepon,Latitude,Longitude,Foto\n");

        for (UmkmRingkasDto item : items) {
            Double lat = item.lokasi() != null ? item.lokasi().lat() : null;
            Double lng = item.lokasi() != null ? item.lokasi().lng() : null;

            sb.append(escapeCsv(item.id())).append(",")
              .append(escapeCsv(item.nama())).append(",")
              .append(escapeCsv(item.kategori())).append(",")
              .append(escapeCsv(item.kecamatan())).append(",")
              .append(escapeCsv(item.telepon())).append(",")
              .append(escapeCsv(lat)).append(",")
              .append(escapeCsv(lng)).append(",")
              .append(escapeCsv(item.foto())).append("\n");
        }

        byte[] csvBytes = ("\uFEFF" + sb).getBytes(StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"umkm-lumajang.csv\"")
                .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .body(csvBytes);
    }

    private String escapeCsv(Object value) {
        if (value == null) return "\"\"";
        return "\"" + value.toString().replace("\"", "\"\"") + "\"";
    }
}