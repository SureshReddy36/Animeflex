// ========================================
// FILE: backend/models/Anime.js
// ========================================
const mongoose = require("mongoose");

const episodeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  videoUrl: { type: String, required: true },
  duration: { type: String }
});

const animeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    posterUrl: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    genre: {
      type: String,
      required: true
    },
    episodes: [episodeSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Anime", animeSchema);