-- Run against your existing application database. No existing data is modified.
CREATE TABLE IF NOT EXISTS homepage_banners (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  enabled TINYINT(1) NOT NULL DEFAULT 0,
  brand VARCHAR(32) NOT NULL DEFAULT '',
  headline VARCHAR(42) NOT NULL DEFAULT '',
  highlight VARCHAR(32) NOT NULL DEFAULT '',
  subtitle VARCHAR(160) NOT NULL DEFAULT '',
  specs_json TEXT NOT NULL,
  button_label VARCHAR(32) NOT NULL DEFAULT 'View product',
  target_url VARCHAR(1000) NOT NULL DEFAULT '',
  duration_seconds TINYINT UNSIGNED NOT NULL DEFAULT 6,
  starts_at_utc DATETIME NULL DEFAULT NULL,
  ends_at_utc DATETIME NULL DEFAULT NULL,
  image_data MEDIUMBLOB NULL,
  image_type VARCHAR(32) NULL,
  alt_text VARCHAR(180) NOT NULL DEFAULT '',
  revision CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Exactly three editable slots. Keep existing configured values on reruns.
INSERT INTO homepage_banners (id,specs_json,revision) VALUES
  (1,'[]','00000000-0000-0000-0000-000000000001'),
  (2,'[]','00000000-0000-0000-0000-000000000002'),
  (3,'[]','00000000-0000-0000-0000-000000000003')
ON DUPLICATE KEY UPDATE id=id;

INSERT INTO admin_modules (module_key,module_name,is_active)
VALUES ('homepage_banners','Homepage Banners',1)
ON DUPLICATE KEY UPDATE module_key=module_key;
