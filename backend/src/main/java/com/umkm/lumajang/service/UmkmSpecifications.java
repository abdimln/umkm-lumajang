package com.umkm.lumajang.service;

import com.umkm.lumajang.entity.Produk;
import com.umkm.lumajang.entity.Umkm;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.jpa.domain.Specification;

/** Membangun kondisi WHERE secara dinamis sesuai filter yang diisi pengguna. */
final class UmkmSpecifications {

    private UmkmSpecifications() {}

    static Specification<Umkm> filter(String q, String kecamatan, String kategori) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (hasText(kecamatan)) {
                predicates.add(cb.equal(
                        cb.lower(root.get("kecamatan").<String>get("nama")),
                        kecamatan.trim().toLowerCase()));
            }
            if (hasText(kategori)) {
                predicates.add(cb.equal(
                        cb.lower(root.get("kategori").<String>get("nama")),
                        kategori.trim().toLowerCase()));
            }
            if (hasText(q)) {
                String pattern = "%" + escapeLike(q.trim().toLowerCase()) + "%";

                Subquery<Integer> produkMatch = query.subquery(Integer.class);
                Root<Produk> p = produkMatch.from(Produk.class);
                produkMatch.select(cb.literal(1)).where(
                        cb.equal(p.get("umkm").get("id"), root.get("id")),
                        cb.like(cb.lower(p.<String>get("nama")), pattern, '\\'));

                predicates.add(cb.or(
                        cb.like(cb.lower(root.<String>get("nama")), pattern, '\\'),
                        cb.like(cb.lower(root.<String>get("deskripsi")), pattern, '\\'),
                        cb.exists(produkMatch)));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    private static boolean hasText(String s) {
        return s != null && !s.isBlank();
    }

    /** "%" dan "_" dari pengguna dianggap teks biasa, bukan wildcard. */
    private static String escapeLike(String s) {
        return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
