// ========================================
// FILE: backend/routes/animeRoutes.js
// ========================================
const express = require("express");
const router = express.Router();
const {
  getAllAnime,
  getAnimeById,
  createAnime
} = require("../controllers/animeController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getAllAnime);
router.get("/:id", protect, getAnimeById);
router.post("/", protect, createAnime);

module.exports = router;