# Redis Results

## Cache results
The product count was cached under the key `catalog:product_count`.

```text
SET catalog:product_count 6
GET catalog:product_count
=> 6
```

## TTL behavior
The key was given a 300-second expiration using `EXPIRE`. After that time, the key would expire automatically.

## Leaderboard output
The sorted set ranking produced the following ordering by price.

```text
1. Smart Watch - 199.99
2. Wireless Headphones - 129.99
3. Mechanical Keyboard - 89.99
4. Coffee Maker - 59.99
5. Backpack - 49.99
6. Desk Lamp - 39.99
```

## Pub/Sub output
The subscriber received the published inventory update immediately after the message was published.
