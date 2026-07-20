CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS product_vectors (
    id SERIAL PRIMARY KEY,
    product_name TEXT NOT NULL,
    embedding vector(3)
);

INSERT INTO product_vectors (product_name, embedding) VALUES
    ('Wireless Headphones', '[0.90, 0.10, 0.05]'),
    ('Smart Watch', '[0.80, 0.20, 0.10]'),
    ('Mechanical Keyboard', '[0.70, 0.30, 0.20]'),
    ('Coffee Maker', '[0.40, 0.60, 0.10]'),
    ('Backpack', '[0.20, 0.70, 0.30]'),
    ('Desk Lamp', '[0.30, 0.50, 0.20]');
