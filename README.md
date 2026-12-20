# 🎨 Smart Wall Paint Visualizer — PaintViz

A full-stack web application that lets users visualize paint colors on their room walls in real-time before painting.

---

## 📁 Project Structure

```
FullStack Project Smart wall paint visulizer/
├── frontend/           ← HTML, CSS, JS (no frameworks)
│   ├── index.html      ← Landing page
│   ├── login.html      ← Login page
│   ├── signup.html     ← Sign Up page
│   ├── dashboard.html  ← Main paint visualizer
│   ├── projects.html   ← Saved projects list
│   ├── vercel.json     ← Vercel static hosting config
│   ├── css/
│   │   ├── style.css
│   │   ├── auth.css
│   │   └── dashboard.css
│   └── js/
│       ├── config.js   ← Local vs production API base URL
│       ├── api.js      ← API helper (fetch calls)
│       ├── auth.js     ← Auth utilities
│       ├── dashboard.js← Visualizer logic + Canvas
│       └── projects.js ← Projects page logic
│
├── backend/            ← Node.js + Express REST API
│   ├── server.js
│   ├── package.json
│   ├── .env            ← Local environment variables (gitignored)
│   ├── .env.example    ← Production env template
│   ├── config/
│   │   └── db.js       ← MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── projects.js
│   ├── middleware/
│   │   └── auth.js     ← JWT middleware
│   └── controllers/
│       ├── authController.js
│       └── projectController.js
│
├── render.yaml         ← Render Blueprint config
├── .gitignore
└── README.md
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)
- VS Code + Live Server extension (for frontend)

---

### 1️⃣ Start MongoDB
Make sure MongoDB is running on your machine:
```bash
mongod
```
Or if using MongoDB Compass, just open it — it starts the service.

---

### 2️⃣ Setup Backend
```bash
cd backend
npm install
npm run dev
```
> Backend runs on: **http://localhost:5000**

---

### 3️⃣ Run Frontend
Open `frontend/index.html` with **Live Server** in VS Code.
> Or just double-click `frontend/index.html` in your browser.

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET  | `/api/auth/profile` | Get user profile (Auth required) |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET  | `/api/projects` | Get all user projects |
| POST | `/api/projects` | Create new project |
| GET  | `/api/projects/:id` | Get single project |
| PUT  | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |
| PUT  | `/api/projects/:id/favorite` | Toggle favorite |

---

## ✨ Features

- 🎨 **35+ Color Palette** with categories (Neutrals, Warm, Cool, Bold, Pastel)
- 🏠 **3D Room Preview** with Canvas-based rendering (perspective view)
- 🖌️ **Click-to-Paint** — click any wall on canvas to paint it
- 🏘️ **6 Room Types** — Living Room, Bedroom, Kitchen, Bathroom, Office, Dining
- 🪑 **Furniture Rendering** — Room-specific furniture (sofa, bed, desk)
- 💾 **Save Projects** — Store color schemes in MongoDB
- ⭐ **Favorites** — Mark projects as favorites
- 📥 **Download Image** — Export room design as PNG
- 🔐 **JWT Authentication** — Secure login/signup
- 📱 **Responsive Design** — Works on mobile, tablet, desktop
- 🌈 **Custom Color Picker** — Use any hex color

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript, Canvas API |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) + bcrypt |
| Styling | CSS Variables, Glassmorphism, Gradient |

---

## 🌐 Deployment (Backend on Render + Frontend on Vercel)

### 1️⃣ Database — MongoDB Atlas
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render).
3. Copy your connection string (`MONGODB_URI`).

### 2️⃣ Push to GitHub
Push this repository to GitHub (`.gitignore` already excludes `node_modules/` and `.env`).

### 3️⃣ Deploy Backend on Render
You can use the included [`render.yaml`](./render.yaml) Blueprint **or** create a Web Service manually:
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables:**
  - `NODE_ENV` = `production`
  - `MONGODB_URI` = your MongoDB Atlas connection string
  - `JWT_SECRET` = strong random secret
  - `FRONTEND_URL` = your Vercel frontend URL (e.g. `https://your-app.vercel.app`, comma-separated for multiple origins)
  - `ALLOW_VERCEL_PREVIEWS` = `false` (set to `true` only if you want `*.vercel.app` preview URLs allowed)

After deployment, copy your Render URL (e.g. `https://smart-wall-paint-backend.onrender.com`).

### 4️⃣ Connect Frontend to Backend
Update `PRODUCTION_API_URL` in [`frontend/js/config.js`](./frontend/js/config.js):
```js
var PRODUCTION_API_URL = 'https://smart-wall-paint-backend.onrender.com/api';
```
Commit and push the change.

### 5️⃣ Deploy Frontend on Vercel
1. Import the GitHub repository in [Vercel](https://vercel.com/).
2. Set **Root Directory** to `frontend`.
3. Leave **Framework Preset** as `Other` (no build command or output directory needed).
4. Deploy!
5. Copy the deployed Vercel URL and set it as `FRONTEND_URL` on Render (then redeploy the backend if needed).

---

## 📌 Notes
- Default MongoDB URI: `mongodb://localhost:27017/smart_paint_visualizer`
- JWT expires in 30 days
- Backend port: 5000 | Frontend: open with Live Server

---

*Built for Smart Wall Paint Visualizer College Project — 2024*
