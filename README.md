# ========================================
# FILE: README.md
# ========================================

# 🎬 AnimeFlix - Netflix-Style Anime Streaming Platform

A full-stack anime streaming website with a dark Netflix-inspired UI, built with vanilla JavaScript, Node.js, Express, and MongoDB.

## ✨ Features

- 🔐 User authentication (JWT-based)
- 📺 Browse anime by categories
- 🎥 Video player with progress tracking
- 👑 Admin panel for uploading anime
- 📱 Fully responsive design
- 🌙 Dark Netflix-style theme
- 🔄 Mock mode for frontend testing

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (Custom responsive design)
- Vanilla JavaScript (No frameworks)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt password hashing

## 📁 Project Structure

```
animeflix/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── animeController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Anime.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── animeRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── css/
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── auth.js
│   │   ├── browse.js
│   │   ├── anime.js
│   │   ├── admin.js
│   │   └── mockData.js
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── browse.html
│   ├── anime.html
│   ├── player.html
│   └── admin.html
│
├── .env
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
```bash
git clone 
cd animeflix
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/animeflix
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/animeflix
```

4. **Start MongoDB** (if using local)
```bash
mongod
```

5. **Start the backend server**
```bash
cd backend
npm run dev
# or
npm start
```

Server will run on `http://localhost:5000`

6. **Open the frontend**

Option 1 - Using Live Server (VS Code):
- Install "Live Server" extension
- Right-click on `frontend/index.html`
- Select "Open with Live Server"

Option 2 - Using Python:
```bash
cd frontend
python -m http.server 8000
```

Option 3 - Using Node.js http-server:
```bash
npm install -g http-server
cd frontend
http-server -p 8000
```

Visit `http://localhost:8000` or `http://127.0.0.1:5500`

## 🧪 Mock Mode (Frontend Testing)

The frontend includes mock mode for testing without a backend:

**Default credentials (Mock Mode):**
- Email: `test@animeflix.com`
- Password: `123456`

To switch between mock and production mode, edit the JavaScript files:

```javascript
// In js/auth.js, js/browse.js, js/anime.js
const USE_MOCK = true;  // Set to false for production
```

## 🔑 API Endpoints

### Authentication
```
POST   /api/auth/signup      - Create new user
POST   /api/auth/login       - Login user
```

### Anime
```
GET    /api/anime            - Get all anime (protected)
GET    /api/anime/:id        - Get single anime (protected)
POST   /api/anime            - Create anime (protected/admin)
```

## 📝 Usage

### User Flow
1. Visit homepage (`index.html`)
2. Sign up or login
3. Browse anime (`browse.html`)
4. Click on anime to view details (`anime.html`)
5. Click episode to watch (`player.html`)

### Admin Flow
1. Login with admin credentials
2. Visit `/admin.html`
3. Fill in anime details
4. Add episodes
5. Upload

## 🎨 Customization

### Change Theme Colors

Edit `frontend/css/styles.css`:

```css
:root {
  --bg-primary: #0f0f0f;      /* Main background */
  --bg-secondary: #181818;    /* Secondary background */
  --accent: #e50914;          /* Primary accent (red) */
  --accent-hover: #f6121d;    /* Hover state */
}
```

### Add Hero Background

Place image in `frontend/assets/images/hero-bg.jpg`

## 🚢 Deployment

### Frontend (Netlify)

1. Push your code to GitHub
2. Connect repository to Netlify
3. Build settings:
   - Base directory: `frontend`
   - Publish directory: `frontend`

### Backend (Render)

1. Create new Web Service on Render
2. Connect your repository
3. Settings:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
4. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`

### Update Frontend API URL

After deploying backend, update in all JS files:

```javascript
const API_BASE_URL = "https://your-backend-url.onrender.com/api";
```

## 🐛 Troubleshooting

**CORS Errors:**
- Ensure backend has CORS enabled
- Check API_BASE_URL in frontend JS files

**MongoDB Connection Failed:**
- Check MongoDB is running
- Verify MONGO_URI in .env
- For Atlas, check network access settings

**401 Unauthorized:**
- Check JWT_SECRET matches in .env
- Verify token is being sent in headers

**Frontend not loading data:**
- Check browser console for errors
- Verify backend is running
- Test API endpoints with Postman

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

**Happy Streaming! 🎬🍿**