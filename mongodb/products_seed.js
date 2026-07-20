use shop;

const products = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 129.99,
    stockQuantity: 50,
    tags: ["audio", "wireless", "bluetooth"],
    ratings: [4, 5, 4]
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 199.99,
    stockQuantity: 30,
    tags: ["wearable", "fitness", "smart"],
    ratings: [5, 4, 5]
  },
  {
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 89.99,
    stockQuantity: 40,
    tags: ["peripherals", "typing", "gaming"],
    ratings: [4, 4, 5]
  },
  {
    name: "Coffee Maker",
    category: "Home",
    price: 59.99,
    stockQuantity: 20,
    tags: ["kitchen", "appliance", "brewing"],
    ratings: [3, 4, 5]
  },
  {
    name: "Backpack",
    category: "Outdoors",
    price: 49.99,
    stockQuantity: 80,
    tags: ["travel", "carry", "daily"],
    ratings: [4, 3, 4]
  },
  {
    name: "Desk Lamp",
    category: "Home",
    price: 39.99,
    stockQuantity: 60,
    tags: ["lighting", "workspace", "desk"],
    ratings: [4, 4, 3]
  }
];

db.products.deleteMany({});
db.products.insertMany(products);
print("Inserted " + products.length + " products into the shop database.");
