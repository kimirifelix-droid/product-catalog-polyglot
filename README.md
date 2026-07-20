# Product Catalog Polyglot

This repository demonstrates a polyglot persistence architecture for a product catalog using MongoDB, Redis, and PostgreSQL with pgvector.

## Project overview
The catalog is stored in MongoDB, cached and ranked in Redis, and searched semantically through PostgreSQL with pgvector. Together, these components show how different databases can be combined for a modern e-commerce workflow.

## Repository structure
- mongodb/ - MongoDB seed, filter, and aggregation scripts
- redis/ - Redis cache, leaderboard, and pub/sub command examples
- pgvector/ - SQL scripts for enabling pgvector and semantic search
- docs/ - Architecture and results documentation

## Setup instructions
1. Install MongoDB, Redis, and PostgreSQL with the pgvector extension.
2. Create a database named `shop` for the MongoDB scripts.
3. Run the MongoDB seed script:
   ```bash
   mongo shop mongodb/products_seed.js
   ```
4. Run the filter and aggregation scripts:
   ```bash
   mongo shop mongodb/product_filters.js
   mongo shop mongodb/aggregation_pipeline.js
   ```
5. Execute the Redis commands from the files in the redis directory:
   ```bash
   redis-cli < redis/cache_commands.txt
   redis-cli < redis/leaderboard_commands.txt
   redis-cli < redis/pubsub_commands.txt
   ```
6. Apply the pgvector SQL scripts in PostgreSQL:
   ```bash
   psql -f pgvector/pgvector_setup.sql
   psql -f pgvector/semantic_search.sql
   ```

## Commands used
- MongoDB seed: `mongo shop mongodb/products_seed.js`
- MongoDB filter: `mongo shop mongodb/product_filters.js`
- MongoDB aggregation: `mongo shop mongodb/aggregation_pipeline.js`
- Redis examples: `redis-cli < redis/cache_commands.txt`
- PostgreSQL setup: `psql -f pgvector/pgvector_setup.sql`
