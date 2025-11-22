# Photo App Client (Vite + React)

This folder contains a Vite + React frontend that talks to the API served from the project root (`/api/*`).

Quick start

1. From the `client` folder install dependencies:

```cmd
cd client
npm install
```

2. Start the dev server (Vite):

```cmd
npm run dev
```

3. Open the app (Vite will show the local URL, usually `http://localhost:5173`). The client calls the backend API endpoints:

- `GET /api/user/list`
- `GET /api/user/:id`
- `GET /api/photo/photosOfUser/:id`

Notes

- In development, the client (Vite) runs on a different port than the Express server. To avoid CORS issues, either run the client and backend on the same origin (build the client and serve from `public/`), or configure a proxy in `vite.config.js` to forward `/api` to `http://localhost:8081`.
- If you prefer the client to be served by the Express server, run `npm run build` and copy `dist/` contents into `public/` or serve static files from the `client/dist` directory.

Proxy example (optional): add `vite.config.js` with proxy to `http://localhost:8081`.
