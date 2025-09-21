import mongoose from "mongoose";
const assignedItemSchema = new mongoose.Schema(
  {
    firstName: String,
    phone: String,
    notes: String,
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    upload: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Upload",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "done"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const AssignedItem = mongoose.model("AssignedItem", assignedItemSchema);
export default AssignedItem;
