import mongoose from "mongoose";
import categories from "../utils/categories.js";

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    avatar: { type: String },
    category: { type: String, required: true, enum: categories },
    date: { type: Date, required: true },
    amount: { type: Number, required: true },
    recurring: { type: Boolean, default: false },
  },
  { timestamps: true },
);

transactionSchema.index({ userId: 1, date: -1 });

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
