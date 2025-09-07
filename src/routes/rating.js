import express from "express";
import Rating from "../models/Rating.js";
import Store from "../models/Store.js";
import User from "../models/user.js";
import { authMiddleware, requireRole } from "../middleware/auth.js";
import { sequelize } from "../config/db.js";

const router = express.Router();

// ✅ Add or update rating (NORMAL user)
router.post("/:id/ratings", authMiddleware, requireRole("NORMAL"), async (req, res) => {
  try {
    const storeId = parseInt(req.params.id);
    const { value } = req.body;

    // Validate rating value
    if (!value || value < 1 || value > 5) {
      return res.status(400).json({ error: "Rating must be 1-5" });
    }

    // Check if store exists
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ error: "Store not found" });

    // Check if user already rated → update else create
    let rating = await Rating.findOne({
      where: { store_id: storeId, user_id: req.user.id },
    });

    if (!rating) {
      rating = await Rating.create({
        store_id: storeId,
        user_id: req.user.id,
        value,
      });
    } else {
      rating.value = value;
      await rating.save();
    }

    res.json({ ok: true, rating });
  } catch (err) {
    console.error("Error adding rating:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Owner: List all raters & average rating
router.get("/:id/ratings", authMiddleware, requireRole("OWNER"), async (req, res) => {
  try {
    const storeId = parseInt(req.params.id);

    // Check store ownership
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ error: "Store not found" });
    if (store.owner_user_id !== req.user.id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // Get all raters
    const raters = await Rating.findAll({
      where: { store_id: storeId },
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    // Get average rating
    const avgRow = await Rating.findOne({
      where: { store_id: storeId },
      attributes: [[sequelize.fn("AVG", sequelize.col("value")), "avg"]],
    });

    res.json({
      avgRating: avgRow ? parseFloat(avgRow.get("avg")) : null,
      raters,
    });
  } catch (err) {
    console.error("Error fetching ratings:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
