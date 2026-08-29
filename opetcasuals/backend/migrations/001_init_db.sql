CREATE TABLE IF NOT EXISTS store_settings (
  id INT PRIMARY KEY,
  data JSON NOT NULL
);

INSERT IGNORE INTO store_settings (id, data) VALUES (1, '{}');

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  size VARCHAR(50),
  is_sold_out BOOLEAN DEFAULT false,
  shopee_link VARCHAR(255),
  whatsapp VARCHAR(50),
  plus JSON,
  minus JSON,
  images JSON,
  order_index INT DEFAULT 0
);
