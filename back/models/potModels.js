import mongoose from "mongoose";

const potSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 30 },
    target: { type: Number, required: true, min: 1 },
    total: { type: Number, default: 0, min: 0 },
    theme: { type: String, required: true },
  },
  { timestamps: true },
);

const Pot = mongoose.model("Pot", potSchema);

export default Pot;
