// ========================================
// FILE: frontend/js/anime.js
// ========================================
const USE_MOCK_ANIME = true;
const API_BASE_URL_ANIME = "http://localhost:5000/api";

const tokenAnime = localStorage.getItem("token");
if (!tokenAnime) {
  window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const animeId = params.get("id");

if (!animeId) {
  window.location.href = "browse.html";
}

async function fetchAnimeDetails() {
  if (USE_MOCK_ANIME) {
    if (typeof mockAnime === "undefined") {
      console.error("mockAnime not loaded");
      return;
    }

    const anime = mockAnime.find(a => a._id === animeId);

    if (!anime) {
      alert("Anime not found (mock mode)");
      window.location.href = "browse.html";
      return;
    }

    renderAnimeDetails(anime);
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL_ANIME}/anime/${animeId}`, {
      headers: {
        Authorization: `Bearer ${tokenAnime}`
      }
    });

    if (response.status === 401) {
      handleAuthErrorAnime();
      return;
    }

    const anime = await response.json();
    renderAnimeDetails(anime);

  } catch (error) {
    console.error("Failed to load anime details:", error);
  }
}

function renderAnimeDetails(anime) {
  const posterEl = document.getElementById("poster");
  posterEl.style.backgroundImage = `url('${anime.posterUrl}')`;

  document.getElementById("title").textContent = anime.title;
  document.getElementById("genre").textContent = anime.genre;
  document.getElementById("description").textContent = anime.description;

  const episodeList = document.getElementById("episodeList");
  episodeList.innerHTML = "";

  if (!anime.episodes || anime.episodes.length === 0) {
    episodeList.innerHTML = "<li>No episodes available.</li>";
    return;
  }

  anime.episodes.forEach((episode, index) => {
    const li = document.createElement("li");

    li.textContent = `Episode ${index + 1}: ${episode.title} (${episode.duration || "N/A"})`;

    li.addEventListener("click", () => {
      window.location.href = `player.html?video=${encodeURIComponent(
        episode.videoUrl
      )}&title=${encodeURIComponent(
        anime.title + " - " + episode.title
      )}`;
    });

    episodeList.appendChild(li);
  });
}

function handleAuthErrorAnime() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

fetchAnimeDetails();
