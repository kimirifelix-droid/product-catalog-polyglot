# Architecture Overview

This project demonstrates a polyglot persistence approach by combining MongoDB, Redis, and PostgreSQL with pgvector for a single product catalog experience.

## Why MongoDB was chosen
MongoDB is well suited for product catalogs because it stores flexible JSON-like documents and makes it easy to query products by category, price, and tags. Its document model maps naturally to catalog data without requiring a rigid schema.

## Why Redis was chosen
Redis is ideal for fast, ephemeral operations like caching frequently requested values and ranking products by price using sorted sets. It provides low-latency reads and simple key-value operations for high-throughput workloads.

## Why pgvector was chosen
pgvector extends PostgreSQL with vector support for similarity search. This makes it possible to perform semantic search over product embeddings and retrieve related products based on meaning rather than exact keywords.

## How the components work together
- MongoDB stores the primary catalog records and supports filtering and aggregation.
- Redis caches catalog counts and supports leaderboard and pub/sub features for real-time updates.
- PostgreSQL with pgvector stores product embeddings and enables semantic matching.

```mermaid
flowchart LR
    Client[Client App] --> MongoDB[MongoDB Catalog]
    Client --> Redis[Redis Cache / Leaderboard / Pub/Sub]
    Client --> PG[PostgreSQL + pgvector]
    MongoDB -->|product queries| Client
    Redis -->|cached values and rankings| Client
    PG -->|semantic search| Client
```
