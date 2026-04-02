<div align="center">
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/React-Light.svg" width="60" alt="React" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/NodeJS-Light.svg" width="60" alt="Node.js" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/SQLite.svg" width="60" alt="SQLite" />

  <h1>TaskFlow: Mini Project Management System</h1>
  <p><em>Built with Node.js, Express, React, and a Google Antigravity aesthetic.</em></p>
</div>

---

## What is this?
Look, most mini project management systems built for assignments are incredibly basic, full of boilerplate UI, and fall apart when tested. This one doesn't. 

TaskFlow is a fully functional, full-stack application. The goal was to build a relentless, stable CRUD system backed by **SQLite** and **Node.js/Express**, whilst wrapping it in a violently minimalistic, ultra-premium frontend.

We didn't just meet the assignment criteria; we built an architecture tailored heavily around performance, input-validation, and an aesthetic mirroring [Google Antigravity](https://antigravity.google/).

<div align="center">
  <img src="assets/demo_dashboard.png" alt="TaskFlow Dashboard View" width="100%" style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); margin-top: 20px;" />
</div>

## The Tech Stack
*No sugarcoating here. Below is exactly what makes this system tick, strictly utilizing raw SQL queries—avoiding heavy ORMs to prioritize speed and raw capability.*

### ⚡ Frontend
- **React + Vite:** Instant hot-reloading and lightning-fast builds.
- **Vanilla CSS:** I completely stripped out Tailwind to manually craft specific pseudo-element glows, deep SVG `backdrop-filters` (noise/grain), and exact typography tracking to hit the Antigravity design. We use `Outfit` font for clean, sharp headers.
- **react-router-dom:** Bulletproof SPA routing.
- **react-hot-toast:** Non-intrusive, pill-shaped alert notifications that don't look like they were built in 2012.

### ⚙️ Backend
- **Node.js & Express:** The API server handles all heavy lifting gracefully on port `5001`.
- **better-sqlite3:** Handles localized SQLite logic. All database querying is done via heavily optimized, pure raw SQL strings. Database lives in `backend/db/app.db`.
- **express-validator:** Built-in middleware enforcing strict body, param, and query validation constraints *before* it ever touches the controller logic.

## Core Features
1. **Dynamic Task Filtering & Sorting:** Backend-native logic handles standard status filtering (`To Do`, `In Progress`, `Done`) and exact chronological `due_date` sorting natively embedded via SQL. 
2. **Cascading Deletions:** Deleting a project triggers constrained SQL cascades—atomically wiping out all its associated nested tasks forever. No orphans left behind.
3. **Pill-Rounded Minimalist Theme:** Replaced standard box-models with extreme corner sweeps (24px+), pure #FFF & #F8F9FA contrast layering, solid-black interactive elements, and a completely custom CSS grid that perfectly auto-aligns footers dynamically based on content spans.

---

## 🚀 How to actually run this locally

You need two active terminal windows to handle both server endpoints simultaneously. The application uses port **5173** for the frontend, and port **5001** for the backend to prevent the notorious `macOS AirPlay port 5000` conflict.

### 1. Boot up the backend API
Open your terminal, traverse into the backend directory, and start the local Node instance:
```bash
cd backend
npm install
npm start
```
*Note: The script is entirely self-sufficient. The very first time this runs, it dynamically detects if `app.db` is missing, initializes it, and aggressively parses `schema.sql` to reconstruct the foundational architecture.*

### 2. Boot up the React UI
Open a second terminal window, maneuver to the frontend, and fire up Vite:
```bash
cd frontend
npm install
npm run dev
```

Finally, open your browser and go to **[http://localhost:5173](http://localhost:5173)**. You'll drop straight into the minimalist dashboard.

<details>
<summary><b>🛠 View the raw API Endpoints</b></summary>

If you want to bypass the frontend and interface natively with `curl` or Postman, the API routes are as follows:

- `GET /api/projects?page=1&limit=10`
- `GET /api/projects/:id`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `GET /api/projects/:projectId/tasks?status=todo&sort=due_date&order=asc`
- `POST /api/projects/:projectId/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

</details>
