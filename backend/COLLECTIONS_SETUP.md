# MongoDB Collections Setup

This document explains how to ensure all MongoDB collections are properly created for the HYPETHREAD backend.

## The Problem

MongoDB collections are only created when you first insert data into them. Even though the Mongoose models are defined correctly, the collections won't exist in the database until data is actually saved.

## Solutions

### 1. Automatic Collection Initialization (Recommended)

The server now automatically initializes all collections on startup. When you start the server, it will:

- Connect to MongoDB
- Create dummy documents for each collection
- Delete the dummy documents immediately
- This ensures all collections exist even if they're empty

**To use this approach:**
```bash
npm start
# or
npm run dev
```

### 2. Manual Seeding (For Development)

If you want to populate the collections with sample data, use the seeding script:

```bash
# Seed all collections with sample data
npm run seed:all

# Or seed only FAQs
npm run seed:faqs
```

### 3. Test Collections

To verify that collections are working correctly:

```bash
npm run test:collections
```

## Available Collections

The following collections will be created:

1. **customersupports** - Customer support Q&A entries
2. **reviews** - Customer reviews and ratings
3. **faqs** - Frequently asked questions
4. **tickets** - Support tickets and conversations

## Collection Schemas

### CustomerSupport
- `question` (String, required) - The support question
- `answer` (String, required) - The answer to the question
- `category` (String) - Category of the support item
- `isActive` (Boolean) - Whether the item is active
- `sortOrder` (Number) - Order for display
- `tags` (Array of Strings) - Tags for filtering
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

### Review
- `customerName` (String, required) - Name of the customer
- `productId` (ObjectId, optional) - Reference to product
- `rating` (Number, required) - Rating from 1-5
- `comment` (String, required) - Review comment
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

### FAQ
- `question` (String, required) - The FAQ question
- `answer` (String, required) - The FAQ answer
- `category` (String) - Category of the FAQ
- `isActive` (Boolean) - Whether the FAQ is active
- `sortOrder` (Number) - Order for display
- `tags` (Array of Strings) - Tags for filtering
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

### Ticket
- `customerRef` (String) - Customer reference
- `name` (String) - Customer name
- `email` (String) - Customer email
- `phone` (String) - Customer phone
- `orderId` (String) - Related order ID
- `subject` (String, required) - Ticket subject
- `description` (String, required) - Ticket description
- `status` (String) - Ticket status (open/resolved)
- `category` (String) - Ticket category
- `priority` (String) - Ticket priority
- `replies` (Array) - Array of replies
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

## Troubleshooting

If collections are still not being created:

1. Check your MongoDB connection string
2. Ensure MongoDB is running
3. Check the server logs for any connection errors
4. Run the test script to verify: `npm run test:collections`

## Environment Variables

Make sure you have the following environment variables set:

```env
MONGO_URI=mongodb://localhost:27017/hypethread
# or
MONGO_HOST=127.0.0.1
MONGO_PORT=27017
MONGO_DB=hypethread
MONGO_USER=your_username
MONGO_PASS=your_password
```
