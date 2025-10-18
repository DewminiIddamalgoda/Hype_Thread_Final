import mongoose from "mongoose";

const connectDB = async (uriFromCaller) => {
  const uri = uriFromCaller || process.env.MONGO_URI;

  if (!uri) {
    throw new Error("No Mongo URI. Set MONGO_URI in .env");
  }

  mongoose.set("strictQuery", true);

  try {
    console.log("⏳ Connecting to MongoDB…");
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 8000
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
