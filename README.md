# Indian Tourism App (Minimal Demo)

This is a small demo Indian Tourism app with a sign-up / sign-in flow. It uses an Express backend with JWT authentication and a tiny static frontend.

## Requirements
- Node.js (14+ recommended)

## Install and run (Windows PowerShell)
```powershell
cd "C:\Users\ryan\Desktop\ater class project\New folder (12)"
npm install
npm start
```

Open http://localhost:3000 in your browser.

## Notes
- This demo uses an in-memory user store (no database). Restarting the server clears accounts.
- The JWT secret is `change_this_secret` by default; set the `JWT_SECRET` env var in production.
- To change the port, set `PORT` env variable.
