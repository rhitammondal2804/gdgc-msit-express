# GDGC MSIT Express

A train-journey themed landing page for GDG on Campus MSIT, built with React and Vite.
Visitors "board" the community: sections are stations on a route, domains are coaches,
events sit on a departure board, members get a boarding pass and admins use a control room.

## Features

- Full landing page: hero, about, domains, events, team, FAQ and a call to action
- Light and dark mode, remembered between visits
- Responsive from 360px phones to wide desktops
- Animations: arriving train, scroll progress train, flip-in departure board, expanding coaches
- Member registration and login (Firebase Authentication)
- Member records stored in Cloud Firestore
- Separate admin login and a protected admin dashboard listing every member
- Demo mode: without Firebase keys the site still runs, storing data in the browser

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Connect the real database (Firebase)

1. Create a project at https://console.firebase.google.com.
2. Build > Authentication > Get started > enable **Email/Password**.
3. Build > Firestore Database > Create database (production mode).
4. Firestore > Rules: paste the contents of `firestore.rules` and publish.
5. Project settings > Your apps > add a **Web app** and copy its config.
6. Copy `.env.example` to `.env` and fill in the six values.
7. Make yourself an admin: register once on the site, copy your user UID from
   Authentication > Users, then in Firestore create collection `admins` with a
   document whose ID is that UID (any field, e.g. `role: "admin"`).
8. Restart `npm run dev`. The "Demo mode" notes disappear when Firebase is connected.

## Deploy

The app uses HashRouter, so it needs no redirect rules on any static host.
Both `netlify.toml` and `vercel.json` are already included.

### Step 1: put the code on GitHub (needed for the submission anyway)

```bash
git init
git add .
git commit -m "GDGC MSIT Express landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/gdgc-msit-express.git
git push -u origin main
```

Create the empty public repository on github.com first (no README, so the push is clean).
`.env` is in `.gitignore`, so your Firebase keys are never pushed.

### Step 2a: Netlify

1. https://app.netlify.com > Add new site > Import an existing project > GitHub > pick the repo.
2. Build settings fill in automatically from `netlify.toml` (build `npm run build`, publish `dist`).
3. Before deploying, open "Add environment variables" and add the six `VITE_FIREBASE_*` values.
4. Deploy. Your link looks like https://gdgc-msit-express.netlify.app (rename it under
   Site configuration > Change site name).

### Step 2b: Vercel (alternative)

1. https://vercel.com/new > Import Git Repository > pick the repo.
2. Framework preset: Vite (detected from `vercel.json`).
3. Expand "Environment Variables" and add the six `VITE_FIREBASE_*` values.
4. Deploy. Your link looks like https://gdgc-msit-express.vercel.app.

### Step 3: allow your new domain in Firebase

Firebase console > Authentication > Settings > Authorized domains > Add domain,
then add your `*.netlify.app` or `*.vercel.app` address. Login will not work on the live site without this.

### Quickest test deploy (no GitHub, demo mode only)

Run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
This deploys a working preview in demo mode (data stays in each visitor's browser).
For the real database, use the GitHub method above, because the Firebase keys are added at build time.

### Updating the live site

Every `git push` to `main` redeploys automatically on both Netlify and Vercel.
If you change environment variables, trigger a new deploy so the build picks them up.

## Project structure

```
src/
  main.jsx              entry point: router + auth provider
  App.jsx               routes and theme
  firebase.js           Firebase setup (only if keys exist)
  utils.js              small helpers
  data/content.js       all landing-page text
  services/             api.js picks firebaseApi.js or demoApi.js
  context/AuthContext   shares the logged-in user across the app
  hooks/                useTheme, useInView, useScrollProgress
  components/           page sections and shared pieces
  pages/                Home, Login, AdminLogin, Dashboard, Admin
  styles/               base.css, home.css, pages.css
```

## Adding photos

Download photos from GDGC MSIT's LinkedIn or Instagram, put them in `public/photos/`,
and list them in the `photos` array in `src/data/content.js`. The "Window view" gallery
appears automatically once the list has at least one photo.

## Updating content

Edit `src/data/content.js`. Team names come from public GDG event pages; replace them
with the current tenure's crew.
