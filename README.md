# Profile Cards

A form that becomes a shareable profile card. The Express server tidies and validates every input, stores each profile in a local JSON file (`data/profiles.json` via `store.js`), and renders every card page (`/p/:slug`) as safe, escaped HTML on the server.

**Built for:** Workora Full Stack Development, Task 2 (User Profile Card Generator)

## What it does

- Live profile card preview while you type (initials, deterministic color, bio counter, skill chips, and links)
- Server-side validation with per-field error messages returned all at once (`400 Bad Request` with `fields`)
- Input tidying: collapsed whitespace for names and bios, plus trimmed and case-insensitive deduplicated skill lists
- Unique shareable card pages built on the server with `escapeHtml()` on every user-supplied value
- Recently created cards list fetched from `GET /api/profiles` and one-click link copying
- Responsive layout for both mobile (`375px`) and desktop viewports

## Start it on your computer

1. Install **Node.js 22** (or Node.js 20+).
2. In the project root folder, install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Or start in production mode:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` in your browser.

## Environment variables

See `.env.example`:

- `PORT` (optional, defaults to `3000`)

## API

| Method | Address | What it does |
|---|---|---|
| `GET` | `/api/profiles` | Returns the 12 newest cards (newest first), each with `url` |
| `POST` | `/api/profiles` | Validates, tidies, and saves a card. Returns `201` with the saved profile and `url`, or `400` with `{ error, fields }` |
| `GET` | `/p/:slug` | Returns one card as a server-rendered HTML page, or a `404` HTML page |

Every API error returns JSON: `{ "error": "what went wrong" }` (plus `"fields": { ... }` on validation errors).

## Storage

Profiles are persisted to `data/profiles.json` using `store.js` (JSON-file storage with atomic temp-file writes). Note that `data/*.json` is ignored by `.gitignore`, and on ephemeral hosting such as Render's free tier, saved files reset when the container restarts or redeploys.

## Verification

With the server running on port 3000, run the API test suite:

```bash
npm run check
```

To test a deployed URL:

```bash
node check-api.mjs https://your-app.onrender.com
```

You can also run syntax checks across all JavaScript files:

```bash
npm run lint
```

## Deploying to GitHub and Render

### 1. Push to GitHub

1. Create a public repository on GitHub (do not initialize with a conflicting README).
2. From the project folder, commit and push:
   ```bash
   git init
   git add .
   git commit -m "Complete Profile Cards app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
   `.gitignore` keeps `node_modules/`, `data/*.json`, and `.env` out of Git.

### 2. Deploy on Render

1. Sign in at [render.com](https://render.com) with GitHub, click **New**, and select **Web Service**.
2. Connect your repository and configure:
   - **Language**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
3. Deploy the service. Render sets `PORT` automatically and `server.js` binds to `0.0.0.0`.
4. Verify the live deployment with `node check-api.mjs https://your-app.onrender.com`.
