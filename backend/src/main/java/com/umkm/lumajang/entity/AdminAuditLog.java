package com.umkm.lumajang.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "admin_audit_log")
public class AdminAuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "username_admin", nullable = false, length = 100)
    private String usernameAdmin;

    @Column(nullable = false, length = 60)
    private String aksi;

    @Column(name = "target_tipe", nullable = false, length = 40)
    private String targetTipe;

    @Column(name = "target_id", length = 100)
    private String targetId;

    @Column(length = 500)
    private String keterangan;

    @Column(name = "dibuat_pada", nullable = false)
    private LocalDateTime dibuatPada = LocalDateTime.now();

    protected AdminAuditLog() {}

    public AdminAuditLog(
            String usernameAdmin,
            String aksi,
            String targetTipe,
            String targetId,
            String keterangan
    ) {
        this.usernameAdmin = usernameAdmin;
        this.aksi = aksi;
        this.targetTipe = targetTipe;
        this.targetId = targetId;
        this.keterangan = keterangan;
        this.dibuatPada = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getUsernameAdmin() { return usernameAdmin; }
    public String getAksi() { return aksi; }
    public String getTargetTipe() { return targetTipe; }
    public String getTargetId() { return targetId; }
    public String getKeterangan() { return keterangan; }
    public LocalDateTime getDibuatPada() { return dibuatPada; }
}