import mongoose from "mongoose";
import User from "../models/userModels.js";
import Transaction from "../models/transactionModels.js";
import { createSampleTransactions } from "../utils/sampleTransactions.js";

await mongoose.connect(process.env.DB_URL);

const user = await User.findOne({ email: "demo@example.com" });

if (user) {
  await Transaction.deleteMany({ userId: user._id });
  await Transaction.insertMany(createSampleTransactions(user._id));
  console.log("Demo transactions refreshed");
} else {
  console.log("Demo user not found");
}

await mongoose.disconnect();
