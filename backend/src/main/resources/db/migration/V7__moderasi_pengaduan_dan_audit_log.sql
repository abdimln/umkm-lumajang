ALTER TABLE pengaduan
    ADD COLUMN IF NOT EXISTS tampil BOOLEAN NOT NULL DEFAULT TRUE;

CREATE TABLE IF NOT EXISTS admin_audit_log (
    id BIGSERIAL PRIMARY KEY,
    username_admin VARCHAR(100) NOT NULL,
    aksi VARCHAR(60) NOT NULL,
    target_tipe VARCHAR(40) NOT NULL,
    target_id VARCHAR(100),
    keterangan VARCHAR(500),
    dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_pengaduan_tampil ON pengaduan (tampil);
CREATE INDEX IF NOT EXISTS idx_audit_log_waktu ON admin_audit_log (dibuat_pada DESC);