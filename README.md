# WeShare: a mental wellness community web app

WeShare is a full-stack web app where people can share how they feel, post updates and stories to a supportive community, track their mood over time, and talk to a wellness chat companion. It runs on a Node.js/Express backend with Firebase (Auth, Firestore, Cloud Storage) and a plain HTML/CSS/JavaScript frontend.

> This repository (NeuroNexus) holds the WeShare website: the frontend and the REST API.

<!-- Screenshot: landing page -->
![WeShare landing page](docs/screenshots/landing.png)

## Features

- **Sign up and log in** with Firebase Authentication (email and password). Signed-in users are redirected to their dashboard; signed-out users are sent back to the landing page.
- **Community feed**: create posts with text, a mood tag, and an optional image or video. Media is uploaded to Firebase Cloud Storage and posts are stored in Firestore.
- **Stories**: share short image/video stories that appear in a stories bar at the top of the dashboard, and delete your own (the file is also removed from Storage).
- **Wellness chat companion**: a chat page with mood check-ins and quick replies ("Feeling stressed", "Need advice"). Replies are chosen by detecting keywords and mood in the user's message.
- **Mood tracker**: log a daily mood score (1 to 10), see a 7-day trend chart (Chart.js), weekly insights such as average mood and positive vs. low days, and a count of days logged.
- **Resources page**: crisis helplines, self-help guides, recommended apps, and videos.
- **Profile and direct messages** pages, plus daily wellness tips on the dashboard.

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript, Chart.js, Firebase JS SDK (Auth) |
| Backend | Node.js, Express 5, REST API |
| Database & storage | Cloud Firestore, Firebase Cloud Storage (via `firebase-admin`) |
| Auth | Firebase Authentication; backend also has email/password auth with bcrypt hashing and JWT |

## Architecture

```
Browser (HTML/CSS/JS)
   │  Firebase Auth (sign in / sign up)
   │  fetch  /api/posts, /api/stories, /api/auth
   ▼
Express server (website/backend/src/app.js)  ── also serves the frontend as static files
   │  firebase-admin
   ▼
Firestore (users, posts, stories)  +  Cloud Storage (uploaded images/videos)
```

Uploaded media arrives as a base64 data URL, is decoded on the server, saved to Cloud Storage, and replaced with a signed URL before the post or story is written to Firestore.

## API

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/auth/signup` | Create a user (password hashed with bcrypt) |
| POST | `/api/auth/login` | Check credentials and return a JWT |
| GET | `/api/posts` | List posts, newest first |
| POST | `/api/posts` | Create a post (text, mood, optional media) |
| GET | `/api/stories` | List stories, newest first |
| POST | `/api/stories` | Create a story (image or video) |
| DELETE | `/api/stories/:id` | Delete a story and its stored file |

## Screenshots

<!-- Replace these placeholders with real screenshots saved in docs/screenshots/ -->

| Dashboard & feed | Wellness chat |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Chat](docs/screenshots/chat.png) |

| Mood tracker | Resources |
|---|---|
| ![Progress](docs/screenshots/progress.png) | ![Resources](docs/screenshots/resources.png) |

## Project structure

```
website/
├── backend/
│   ├── package.json
│   └── src/
│       ├── app.js              # Express server, routes, static hosting
│       ├── config/firebase.js  # firebase-admin setup (Firestore + Storage)
│       ├── controllers/        # auth, posts, stories logic
│       ├── middleware/auth.js  # Firebase ID token verification
│       └── routes/             # /api/auth, /api/posts, /api/stories
├── frontend/
│   ├── index.html              # landing page with login / sign-up
│   ├── html/                   # dashboard, chat, progress, messages, profile, resources
│   ├── css/
│   └── js/                     # firebase-config, dashboard, stories, chat
└── firebase-setup-guide.md
```

## Run it locally

**Prerequisites:** Node.js 18+ and a Firebase project with Authentication (Email/Password), Firestore, and Cloud Storage enabled.

1. Clone the repo and install backend dependencies:
   ```bash
   git clone https://github.com/likhithaundavalli/-NeuroNexus.git
   cd -NeuroNexus/website/backend
   npm install
   ```
2. In the Firebase console, go to **Project settings → Service accounts → Generate new private key** and save the file as `website/backend/serviceAccountKey.json`. It is git-ignored; never commit it.
3. Create `website/backend/.env`:
   ```env
   PORT=5000
   JWT_SECRET=any-long-random-string
   # optional, defaults to <project-id>.appspot.com
   GCLOUD_STORAGE_BUCKET=your-project-id.appspot.com
   ```
4. Put your Firebase web app config in `website/frontend/js/firebase-config.js` and in the inline config in `website/frontend/index.html` (see `website/firebase-setup-guide.md`).
5. Start the server:
   ```bash
   npm start
   ```
6. Open http://localhost:5000, sign up, and you land on the dashboard.

## What I learned

- Designing a REST API in Express and organising it into routes, controllers, and middleware.
- Using Firestore as a NoSQL database and handling media uploads to Cloud Storage with signed URLs.
- Wiring Firebase Authentication into a multi-page frontend and protecting pages for signed-in users.
- Keeping secrets (service account key, `.env`) out of version control.

## Roadmap

- Turn the backend auth middleware back on for post and story routes (it is off for local development).
- Save mood logs and direct messages in Firestore instead of the browser's localStorage.
- Connect the chat companion to an LLM API for more natural replies.
- Deploy the app (for example Firebase Hosting for the frontend and Render or Cloud Run for the API).

## Author

**Likhitha U**: [GitHub](https://github.com/likhithaundavalli)
