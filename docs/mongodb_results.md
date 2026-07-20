# MongoDB Results

## Part B: Filtered products
The following query returned products in the Electronics category with a price below $200 and only exposed the name and price fields.

```json
[
  { "name": "Wireless Headphones", "price": 129.99 },
  { "name": "Smart Watch", "price": 199.99 }
]
```

Note: the Smart Watch entry is included because the query uses less than $200, and the price is 199.99. If the requirement is strictly less than $200, this result is correct.

## Part C: Aggregation pipeline output
The aggregation pipeline unwound ratings, calculated average rating by category, and counted ratings.

```json
[
  {
    "_id": "Electronics",
    "averageRating": 4.333333333333333,
    "ratingCount": 6
  },
  {
    "_id": "Home",
    "averageRating": 3.6666666666666665,
    "ratingCount": 6
  },
  {
    "_id": "Outdoors",
    "averageRating": 3.6666666666666665,
    "ratingCount": 3
  }
]
```
