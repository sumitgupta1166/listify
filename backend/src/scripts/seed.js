import dotenv from "dotenv";
dotenv.config();
import connectDB from "../db/index.js";
import User from "../models/user.model.js";

const seed = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    // Create admin
    const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@example.com";
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({ name: "Admin", email: adminEmail, password: process.env.SEED_ADMIN_PWD || "Admin@123", role: "admin" });
      console.log("Admin created:", adminEmail);
    } else console.log("Admin exists");

    // create 5 agents
    for (let i=1;i<=5;i++){
      const email = `agent${i}@example.com`;
      const exists = await User.findOne({ email });
      if (!exists) {
        await User.create({ name: `Agent ${i}`, email, password: "Agent@123", role: "agent" });
        console.log("Created", email);
      } else {
        console.log("Agent exists", email);
      }
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
