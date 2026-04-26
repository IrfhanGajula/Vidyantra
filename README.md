# 🧠 Vidyantra — Student Adaptive Learning System

> A modern, AI-powered adaptive learning platform built for students who want to master their academic journey.

![Vidyantra Banner](login_bg.png)

---

## 📌 Overview

**Vidyantra** is a fully client-side, single-page application (SPA) designed to provide students with a personalized and structured learning experience. It features adaptive assessments, real-time analytics, course management, and interactive study tools — all without requiring a backend server.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Login & Register with glassmorphism UI, show/hide password, forgot password popup |
| 📊 **Dashboard** | Personalized stats — learning hours, quiz scores, course progress |
| 📚 **Courses** | Browse and continue courses with YouTube video integration |
| 🧪 **Assessments** | Daily quizzes, Topic quizzes, Formative & Mock Exams with exam security |
| 📈 **Analytics** | Real performance history, knowledge heatmap, formative insights |
| 👤 **Profile** | Dynamic profile page with activity feed and stats |
| ⚙️ **Settings** | Edit name, email, and academic level |
| 🃏 **Study Tools** | Flashcards, Mind Maps, AI Summary Generator |
| 🎮 **Mind Refreshers** | Mini Sudoku & Word Scramble games |
| 📱 **Responsive** | Fully mobile-responsive with bottom navigation on small screens |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **Vanilla CSS** — Custom design system with CSS Variables & Glassmorphism
- **Vanilla JavaScript** — SPA rendering, state management, localStorage persistence
- **Font Awesome 6** — Icons
- **Google Fonts** — Typography (Inter)

> No frameworks. No dependencies. No build step required.

---

## 🚀 Getting Started

### Run Locally

Just open the file directly in your browser:

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/vidyantra.git
cd vidyantra

# Open in browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

Or use a local server (recommended for best results):

```bash
npx serve .
```

---

## 🔑 Demo Credentials

Use the following credentials to log in and explore the platform:

| Field | Value |
|---|---|
| **Email** | `student@vidyantra.com` |
| **Password** | `password123` |

---

## 📁 Project Structure

```
vidyantra/
├── index.html          # App shell & sidebar navigation
├── app.js              # Core SPA logic, views & state management
├── components.js       # Reusable modals (Flashcards, Mindmap, Games)
├── style.css           # Full design system & responsive styles
├── login_bg.png        # Login page background image
├── register_bg.png     # Register page background image
└── README.md           # This file
```

---

## 🌐 Deployment (Render)

This is a **static site** — no build step needed.

1. Push to GitHub
2. Go to [render.com](https://render.com) → **New → Static Site**
3. Connect your GitHub repository
4. Set **Publish Directory** to `.`
5. Leave **Build Command** blank
6. Click **Deploy** ✅

---

## 📸 Screenshots

| Login Page | Dashboard | Analytics |
|---|---|---|
| Glassmorphism form on educational background | Personalized stats & course progress | Real quiz history & heatmap |

---

## 🗺️ Roadmap

- [ ] Real AI summarization via Gemini/OpenAI API
- [ ] Laravel/PHP backend with MySQL database
- [ ] Gamification — XP system, badges & leaderboards
- [ ] Knowledge gap analysis & activity heatmaps
- [ ] Collaborative study rooms

---

## 👨‍💻 Author

**Ajay Kumar**  
Student Adaptive Learning System — Vidyantra  
Built with ❤️ for modern education.

---

## 📄 License

This project is for educational purposes. All rights reserved © 2026 Vidyantra.
