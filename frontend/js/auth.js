// ========================================
// FILE: frontend/js/auth.js
// ========================================
const USE_MOCK_AUTH = true;
const API_BASE_URL = "http://localhost:5000/api";

const mockUser = {
  email: "test@animeflix.com",
  password: "123456",
  token: "mock-jwt-token-123",
  user: {
    id: "1",
    name: "Test User",
    email: "test@animeflix.com"
  }
};

function showError(message) {
  const errorEl = document.getElementById("errorMessage");
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearError() {
  const errorEl = document.getElementById("errorMessage");
  if (errorEl) {
    errorEl.textContent = "";
  }
}

/* ===================================== LOGIN ===================================== */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      showError("Please enter email and password.");
      return;
    }

    if (USE_MOCK_AUTH) {
      if (email === mockUser.email && password === mockUser.password) {
        localStorage.setItem("token", mockUser.token);
        localStorage.setItem("user", JSON.stringify(mockUser.user));
        window.location.href = "browse.html";
      } else {
        showError("Invalid email or password (mock login)");
      }
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        showError(data.message || "Login failed.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "browse.html";

    } catch (error) {
      showError("Unable to connect to server.");
    }
  });
}

/* ===================================== SIGNUP ===================================== */
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {
      showError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    if (USE_MOCK_AUTH) {
      localStorage.setItem("token", mockUser.token);
      localStorage.setItem("user", JSON.stringify({
        id: "1",
        name,
        email
      }));
      window.location.href = "browse.html";
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        showError(data.message || "Signup failed.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "browse.html";

    } catch (error) {
      showError("Unable to connect to server.");
    }
  });
}
