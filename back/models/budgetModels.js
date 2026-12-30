import mongoose from "mongoose";
import categories from "../utils/categories.js";

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: { type: String, required: true, enum: categories },
    maximum: { type: Number, required: true, min: 1 },
    theme: { type: String, required: true },
  },
  { timestamps: true },
);

const Budget = mongoose.model("Budget", budgetSchema);

export default Budget;
