# Create Missing Collections in MongoDB

You need to create two collections in your MongoDB database: `customersupport` and `review`.

## Method 1: Using MongoDB Compass (Easiest)

1. Open MongoDB Compass
2. Connect to your MongoDB instance (usually `mongodb://localhost:27017` or `mongodb://127.0.0.1:27017`)
3. Select the `user_db` database
4. Click on the database name and select "Create Collection"
5. Create two collections: `customersupport` and `review`

## Method 2: Using MongoDB Shell Commands

Open MongoDB shell and run these commands:

```javascript
// Switch to your database
use user_db

// Create customersupport collection with sample data
db.customersupport.insertMany([
  {
    question: "How do I track my order?",
    answer: "You can track your order by logging into your account and going to the 'My Orders' section.",
    category: "Order Tracking",
    isActive: true,
    sortOrder: 1,
    tags: ["tracking", "orders", "shipping"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for unused items in original packaging.",
    category: "Returns & Exchanges",
    isActive: true,
    sortOrder: 2,
    tags: ["returns", "refunds", "policy"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    question: "How do I contact customer support?",
    answer: "You can contact our support team through the live chat on our website.",
    category: "Contact Support",
    isActive: true,
    sortOrder: 3,
    tags: ["contact", "support", "help"],
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// Create review collection with sample data
db.review.insertMany([
  {
    customerName: "Sarah Johnson",
    rating: 5,
    comment: "Amazing quality t-shirts! The fabric is soft and the print is vibrant.",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    customerName: "Mike Chen",
    rating: 4,
    comment: "Great customer service and fast shipping. The design came out exactly as expected.",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    customerName: "Emily Rodriguez",
    rating: 5,
    comment: "Love the customization options! Easy to use design tool and excellent print quality.",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    customerName: "David Kim",
    rating: 4,
    comment: "Good value for money. The t-shirt fits well and the material is comfortable.",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    customerName: "Lisa Thompson",
    rating: 5,
    comment: "Perfect for gifts! The packaging was nice and the delivery was on time.",
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// Verify collections were created
show collections
```

## Method 3: Using Node.js Script

If you have MongoDB running, you can use this script:

```bash
# First, create a .env file with your MongoDB connection
echo "MONGO_URI=mongodb://127.0.0.1:27017/user_db" > .env

# Then run the script
npm run create:collections
```

## Collection Schemas

### customersupport Collection
- `question` (String, required) - The support question
- `answer` (String, required) - The answer to the question
- `category` (String) - Category of the support item
- `isActive` (Boolean) - Whether the item is active
- `sortOrder` (Number) - Order for display
- `tags` (Array of Strings) - Tags for filtering
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

### review Collection
- `customerName` (String, required) - Name of the customer
- `rating` (Number, required) - Rating from 1-5
- `comment` (String, required) - Review comment
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

## Verification

After creating the collections, you should see:
- `user_db` database with collections: `faqs`, `tickets`, `customersupport`, `review`
