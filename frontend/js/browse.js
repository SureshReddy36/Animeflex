// ========================================
// FILE: frontend/js/browse.js
// ========================================
const USE_MOCK = true;
const API_BASE_URL_BROWSE = "http://localhost:5000/api";

const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});

const trendingRow = document.getElementById("trendingRow");
const actionRow = document.getElementById("actionRow");

async function loadAnime() {
  if (USE_MOCK) {
    if (typeof mockAnime === "undefined") {
      console.error("mockAnime not loaded");
      return;
    }
    renderAnime(mockAnime);
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL_BROWSE}/anime`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (res.status === 401) {
      handleAuthError();
      return;
    }

    const data = await res.json();
    renderAnime(data);
  } catch (error) {
    console.error("Failed to load anime:", error);
  }
}

function renderAnime(animeList) {
  trendingRow.innerHTML = "";
  actionRow.innerHTML = "";

  animeList.forEach(anime => {
    const card = document.createElement("div");
    card.className = "anime-card";

    card.innerHTML = `
      <div class="anime-poster" style="background-image:url('${anime.posterUrl}')"></div>
      <h3>${anime.title}</h3>
    `;

    card.addEventListener("click", () => {
      window.location.href = `anime.html?id=${anime._id}`;
    });

    if (anime.category === "Trending Anime") {
      trendingRow.appendChild(card);
    }

    if (anime.category === "Action & Fantasy") {
      actionRow.appendChild(card);
    }
  });
}

function handleAuthError() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

loadAnime();
