# Vector Search Results

## Semantic search query
The cosine distance query used the vector `[0.85,0.15,0.05]`.

```sql
SELECT
    product_name,
    embedding <=> '[0.85,0.15,0.05]'::vector AS distance
FROM product_vectors
ORDER BY embedding <=> '[0.85,0.15,0.05]'::vector
LIMIT 2;
```

## Returned products
The top matches were expected to be:

- Wireless Headphones with a distance of about 0.05
- Smart Watch with a distance of about 0.07

## Explanation
These products were returned because their vectors are closest to the query vector, which makes them the most semantically similar in this sample dataset.
