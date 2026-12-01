package com.umkm.lumajang.dto;

public record LoginResponse(String token, long expiresIn, String username, String nama) {}
