# Happy Paws – Pet Adoption System

## Project structure
- `frontend/` React + Vite application
- `backend/` Express + MongoDB API

## 1. Backend setup
Open a terminal in `backend`:

```bash
npm install
```

Create `backend/.env` from `.env.example` and set your MongoDB Atlas URI:

```env
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/YOUR_DATABASE?retryWrites=true&w=majority
PORT=5000
FRONTEND_ORIGINS=http://localhost:5173,https://YOUR-NETLIFY-SITE.netlify.app
```

Start locally:

```bash
npm run dev
```

Check:
- `http://localhost:5000/health`
- `http://localhost:5000/api/pets`

For Render, set `MONGO_URI`, `FRONTEND_ORIGINS`, and `NODE_ENV=production` in Environment. Build command: `npm install`; Start command: `npm start`.

## 2. Frontend setup
Open another terminal in `frontend`:

```bash
npm install
```

Create `frontend/.env` from `.env.example`. For the existing Render service, use:

```env
VITE_API_URL=https://pet-adoption-qmia.onrender.com
```

Run locally:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Upload the **contents of `frontend/dist`** to Netlify. `index.html` must be at the deployment root. Do not upload `.env` files.

## Existing backend
This frontend is configured to use `https://pet-adoption-qmia.onrender.com` by default. If you deploy the included backend separately, change `VITE_API_URL` to its URL and add your Netlify domain to `FRONTEND_ORIGINS`.

## Important
- Never put `MONGO_URI` in the frontend.
- Never upload `.env` or credentials to GitHub or Netlify.
- The demo login is `admin` / `12345`; change it before using this as a real service.
- This is a learning project, not a production identity/authentication system.
