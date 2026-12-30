-- Run AFTER 008-homepage-promotions.sql in your existing application database.
CREATE TABLE IF NOT EXISTS page_promotions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  page_target VARCHAR(24) NOT NULL,
  target_path VARCHAR(120) NOT NULL DEFAULT '',
  delay_seconds SMALLINT UNSIGNED NOT NULL DEFAULT 3,
  starts_at_utc DATETIME NULL DEFAULT NULL,
  ends_at_utc DATETIME NULL DEFAULT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 0,
  archived TINYINT(1) NOT NULL DEFAULT 0,
  alt_text VARCHAR(180) NOT NULL,
  target_url VARCHAR(1000) NOT NULL DEFAULT '',
  image_data MEDIUMBLOB NULL,
  image_type VARCHAR(32) NULL,
  revision CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_page_active (page_target, archived, enabled)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Preserve the original banner, its image, link and enabled state.
-- Retain its ID even if later archived so rerunning never resurrects it.
INSERT INTO page_promotions
  (id,name,page_target,delay_seconds,enabled,alt_text,target_url,image_data,image_type,revision,updated_at)
SELECT 1,'Original homepage banner','home',1,enabled,alt_text,target_url,image_data,image_type,revision,updated_at
FROM homepage_promotions WHERE id=1
ON DUPLICATE KEY UPDATE id=page_promotions.id;

INSERT INTO admin_modules (module_key,module_name,is_active)
VALUES ('promotions','Promotions',1)
ON DUPLICATE KEY UPDATE module_key=module_key;
