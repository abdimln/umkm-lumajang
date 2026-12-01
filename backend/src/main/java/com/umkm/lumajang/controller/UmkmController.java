package com.umkm.lumajang.controller;

import com.umkm.lumajang.dto.*;
import com.umkm.lumajang.service.UmkmService;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class UmkmController {

    private final UmkmService service;

    public UmkmController(UmkmService service) {
        this.service = service;
    }

    // GET /api/umkm?q=kopi&kecamatan=Tempeh&kategori=Pertanian
    @GetMapping("/umkm")
    public ListResponse<UmkmRingkasDto> list(@RequestParam(required = false) String q,
                                             @RequestParam(required = false) String kecamatan,
                                             @RequestParam(required = false) String kategori) {
        List<UmkmRingkasDto> data = service.search(q, kecamatan, kategori);
        return new ListResponse<>(data.size(), data);
    }

    // GET /api/umkm/3
    @GetMapping("/umkm/{id}")
    public ItemResponse<UmkmDetailDto> detail(@PathVariable Long id) {
        return new ItemResponse<>(service.findById(id));
    }

    @GetMapping("/kategori")
    public ItemResponse<List<String>> categories() {
        return new ItemResponse<>(service.categories());
    }

    @GetMapping("/kecamatan")
    public ItemResponse<List<String>> districts() {
        return new ItemResponse<>(service.districts());
    }
}
