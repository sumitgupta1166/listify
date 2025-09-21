import mongoose from "mongoose";

const connectDB = async (mongoUri) => {
  if (!mongoUri) throw new Error("MONGO_URI not provided");
  await mongoose.connect(mongoUri, );
  console.log("MongoDB connected");
};

export default connectDB;
