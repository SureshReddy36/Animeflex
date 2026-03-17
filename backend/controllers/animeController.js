// ========================================
// FILE: backend/controllers/animeController.js
// ========================================
const Anime = require("../models/Anime");

/* =====================
   GET ALL ANIME
   ===================== */
exports.getAllAnime = async (req, res) => {
  try {
    const anime = await Anime.find().sort({ createdAt: -1 });
    res.json(anime);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch anime" });
  }
};

/* =====================
   GET SINGLE ANIME
   ===================== */
exports.getAnimeById = async (req, res) => {
  try {
    const anime = await Anime.findById(req.params.id);
    if (!anime) {
      return res.status(404).json({ message: "Anime not found" });
    }
    res.json(anime);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch anime" });
  }
};

/* =====================
   CREATE ANIME (ADMIN)
   ===================== */
exports.createAnime = async (req, res) => {
  const { title, description, posterUrl, category, genre, episodes } = req.body;

  try {
    const anime = await Anime.create({
      title,
      description,
      posterUrl,
      category,
      genre,
      episodes
    });

    res.status(201).json(anime);
  } catch (error) {
    res.status(400).json({ message: "Failed to create anime" });
  }
};