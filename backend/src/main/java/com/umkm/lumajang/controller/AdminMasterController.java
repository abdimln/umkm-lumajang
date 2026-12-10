package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.ItemResponse;
import com.umkm.lumajang.dto.MasterItemDto;
import com.umkm.lumajang.dto.MasterRequest;
import com.umkm.lumajang.service.AdminMasterService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** Kelola data master kategori & kecamatan (wajib token admin). */
@RestController
@RequestMapping("/api/admin")
public class AdminMasterController {

    private final AdminMasterService service;

    public AdminMasterController(AdminMasterService service) {
        this.service = service;
    }

    @GetMapping("/kategori")
    public ItemResponse<List<MasterItemDto>> listKategori() {
        return new ItemResponse<>(service.listKategori());
    }

    @PostMapping("/kategori")
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse<MasterItemDto> createKategori(@Valid @RequestBody MasterRequest request) {
        return new ItemResponse<>(service.createKategori(request.nama()));
    }

    @DeleteMapping("/kategori/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteKategori(@PathVariable Long id) {
        service.deleteKategori(id);
    }

    @GetMapping("/kecamatan")
    public ItemResponse<List<MasterItemDto>> listKecamatan() {
        return new ItemResponse<>(service.listKecamatan());
    }

    @PostMapping("/kecamatan")
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse<MasterItemDto> createKecamatan(@Valid @RequestBody MasterRequest request) {
        return new ItemResponse<>(service.createKecamatan(request.nama()));
    }

    @DeleteMapping("/kecamatan/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteKecamatan(@PathVariable Long id) {
        service.deleteKecamatan(id);
    }
}
