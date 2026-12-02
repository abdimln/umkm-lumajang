package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.entity.Pengaduan;
import com.umkm.lumajang.service.AdminStatsService;
import com.umkm.lumajang.service.AdminUmkmService;
import com.umkm.lumajang.service.PengaduanService;
import com.umkm.lumajang.service.UmkmService;
import jakarta.validation.Valid;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private static final Set<String> ALLOWED_EXT = Set.of(".jpg", ".jpeg", ".png", ".webp");

    private final AdminUmkmService umkmService;
    private final AdminStatsService statsService;
    private final UmkmService publicUmkmService;
    private final PengaduanService pengaduanService;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    public AdminController(
            AdminUmkmService umkmService,
            AdminStatsService statsService,
            UmkmService publicUmkmService,
            PengaduanService pengaduanService
    ) {
        this.umkmService = umkmService;
        this.statsService = statsService;
        this.publicUmkmService = publicUmkmService;
        this.pengaduanService = pengaduanService;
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

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<UploadResponse> uploadFoto(@RequestParam("file") MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body(new UploadResponse("", "File gambar wajib dipilih."));
        }
        String original = file.getOriginalFilename() != null ? file.getOriginalFilename().toLowerCase(Locale.ROOT) : "";
        String ext = original.contains(".") ? original.substring(original.lastIndexOf('.')) : "";
        if (!ALLOWED_EXT.contains(ext)) {
            return ResponseEntity.badRequest().body(new UploadResponse("", "Format file harus JPG, JPEG, PNG, atau WEBP."));
        }

        Path targetDir = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(targetDir);
        String filename = UUID.randomUUID() + ext;
        Path targetFile = targetDir.resolve(filename).normalize();
        if (!targetFile.startsWith(targetDir)) {
            return ResponseEntity.badRequest().body(new UploadResponse("", "Nama file tidak valid."));
        }
        Files.write(targetFile, file.getBytes());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new UploadResponse(filename, "/uploads/" + filename));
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

    @GetMapping("/pengaduan/export.csv")
    public ResponseEntity<byte[]> exportPengaduanCsv() {
        List<Pengaduan> items = pengaduanService.findAll(null);

        StringBuilder sb = new StringBuilder();
        sb.append("Kode Tiket,Jenis,Pelapor,Kecamatan,UMKM,Judul,Status,Tampil\n");

        for (Pengaduan p : items) {
            sb.append(escapeCsv(p.getKodeTiket())).append(",")
              .append(escapeCsv(p.getJenis())).append(",")
              .append(escapeCsv(p.getNamaPelapor())).append(",")
              .append(escapeCsv(p.getKecamatan())).append(",")
              .append(escapeCsv(p.getNamaUmkm())).append(",")
              .append(escapeCsv(p.getJudul())).append(",")
              .append(escapeCsv(p.getStatus())).append(",")
              .append(escapeCsv(p.isTampil())).append("\n");
        }

        byte[] csvBytes = ("\uFEFF" + sb).getBytes(StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"pengaduan-lumajang.csv\"")
                .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .body(csvBytes);
    }

    private String escapeCsv(Object value) {
        if (value == null) return "\"\"";
        return "\"" + value.toString().replace("\"", "\"\"") + "\"";
    }
}