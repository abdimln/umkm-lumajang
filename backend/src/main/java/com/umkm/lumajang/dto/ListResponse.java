package com.umkm.lumajang.dto;

import java.util.List;

public record ListResponse<T>(int total, List<T> data) {}
