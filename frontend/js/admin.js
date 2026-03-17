// ========================================
// FILE: frontend/js/admin.js
// ========================================
const API_BASE_URL_ADMIN = "http://localhost:5000/api";
const tokenAdmin = localStorage.getItem("token");

if (!tokenAdmin) {
  window.location.href = "login.html";
}

const episodesContainer = document.getElementById("episodes");
const addEpisodeBtn = document.getElementById("addEpisodeBtn");
const submitAnimeBtn = document.getElementById("submitAnimeBtn");
const messageEl = document.getElementById("adminMessage");

function showMessage(message, isError = true) {
  messageEl.textContent = message;
  messageEl.style.color = isError ? "#e50914" : "#4caf50";
}

function addEpisodeRow() {
  const div = document.createElement("div");
  div.className = "episode-row";

  div.innerHTML = `
    <input type="text" placeholder="Episode Title" class="ep-title" />
    <input type="text" placeholder="Video URL (.mp4)" class="ep-url" />
    <input type="text" placeholder="Duration (24m)" class="ep-duration" />
  `;

  episodesContainer.appendChild(div);
}

addEpisodeRow();

addEpisodeBtn.addEventListener("click", addEpisodeRow);

submitAnimeBtn.addEventListener("click", async () => {
  showMessage("");

  const title = document.getElementById("title").value.trim();
  const genre = document.getElementById("genre").value.trim();
  const category = document.getElementById("category").value.trim();
  const posterUrl = document.getElementById("posterUrl").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !genre || !category || !posterUrl || !description) {
    showMessage("All anime fields are required.");
    return;
  }

  const episodeRows = document.querySelectorAll(".episode-row");
  const episodes = [];

  episodeRows.forEach(row => {
    const title = row.querySelector(".ep-title").value.trim();
    const videoUrl = row.querySelector(".ep-url").value.trim();
    const duration = row.querySelector(".ep-duration").value.trim();

    if (title && videoUrl) {
      episodes.push({ title, videoUrl, duration });
    }
  });

  if (episodes.length === 0) {
    showMessage("At least one episode is required.");
    return;
  }

  const payload = {
    title,
    genre,
    category,
    posterUrl,
    description,
    episodes
  };

  try {
    const response = await fetch(`${API_BASE_URL_ADMIN}/anime`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenAdmin}`
      },
      body: JSON.stringify(payload)
    });

    if (response.status === 401) {
      handleAuthErrorAdmin();
      return;
    }

    if (!response.ok) {
      showMessage("Failed to upload anime.");
      return;
    }

    showMessage("Anime uploaded successfully!", false);

    document.querySelectorAll("input, textarea").forEach(el => el.value = "");
    episodesContainer.innerHTML = "";
    addEpisodeRow();

  } catch (error) {
    showMessage("Server error. Try again.");
  }
});

function handleAuthErrorAdmin() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}