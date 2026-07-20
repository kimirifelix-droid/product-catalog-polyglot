SELECT
    product_name,
    embedding <=> '[0.85,0.15,0.05]'::vector AS distance
FROM product_vectors
ORDER BY embedding <=> '[0.85,0.15,0.05]'::vector
LIMIT 2;
