import express from "express";
import Habit from "../models/Habit.js";
import User from "../models/User.js";

const router = express.Router();

// Add habit
router.post("/", async (req, res) => {
  try {
    const { userId, title } = req.body;
    const habit = new Habit({ userId, title });
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user habits
router.get("/:userId", async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.params.userId });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark habit as completed
router.post("/:habitId/complete", async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.habitId);
    if (!habit) return res.status(404).json({ error: "Habit not found" });

    const today = new Date().setHours(0, 0, 0, 0);
    if (!habit.completedDates.some(date => new Date(date).setHours(0,0,0,0) === today)) {
      habit.completedDates.push(new Date());
      await habit.save();

      // Update user points and streak
      const user = await User.findById(habit.userId);
      user.points += 10; // 10 points per completion
      user.streak += 1;  // Increment streak
      await user.save();
    }

    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
