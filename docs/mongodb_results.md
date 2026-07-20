# MongoDB Results

## Part B: Filtered products
The following query returned products in the Electronics category with a price below $200 and only exposed the name and price fields.

```json
[
  { "name": "Wireless Headphones", "price": 129.99 },
  { "name": "Smart Watch", "price": 199.99 },
  { "name": "Mechanical Keyboard", "price": 89.99 }
]
```

The query uses the condition $lt: 200, so all three products appear because each price is less than 200.

## Part C: Aggregation pipeline output
The aggregation pipeline unwound ratings, calculated average rating by category, and counted ratings.

```json
[
  {
    "_id": "Electronics",
    "averageRating": 4.444444444444445,
    "ratingCount": 9
  },
  {
    "_id": "Home",
    "averageRating": 3.8333333333333335,
    "ratingCount": 6
  },
  {
    "_id": "Outdoors",
    "averageRating": 3.6666666666666665,
    "ratingCount": 3
  }
]
```
