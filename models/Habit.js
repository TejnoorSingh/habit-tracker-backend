import mongoose from "mongoose";

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  completedDates: [{ type: Date }]
}, { timestamps: true });

export default mongoose.model("Habit", habitSchema);
