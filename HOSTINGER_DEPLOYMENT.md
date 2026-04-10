# Hostinger Deployment Guide

This repository is now split into two standalone app roots for Hostinger:

- `frontend/` - Vite frontend
- `backend/` - Express API

There is no active Supabase integration in the application code. Any old Supabase notes or seed files are archived under `archive/supabase/`.

## 1. Frontend app

Create a frontend web app from this repo with:

- Framework preset: `Vite`
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

Notes:

- Add `VITE_API_BASE_URL=https://api.yourdomain.com` as an environment variable before deploy.
- `frontend/public/.htaccess` is included so direct visits to `/about`, `/products`, `/calculator`, and `/admin` resolve back to `index.html`.
- If your frontend and API are served from the same origin, `VITE_API_BASE_URL` can stay empty, but the current recommended setup is a split frontend/API deployment.

## 2. Backend app

Create a backend Node.js app from this repo with:

- Framework preset: `Express.js`
- Root directory: `backend`
- Start command: `npm start`

## 3. Required backend environment variables

Minimum:

```env
NODE_ENV=production
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
ADMIN_BOOTSTRAP_USERNAME=admin@yourdomain.com
ADMIN_BOOTSTRAP_PASSWORD=use-a-strong-password-here
DATA_DIR=./data
```

Important:

- Do not manually set `PORT` on Hostinger unless their dashboard or support explicitly requires it.
- Let Hostinger inject the runtime port for the Node.js app.
- Hardcoding `PORT=4000` on managed hosting can make the app listen on the wrong port and cause browser timeouts.

Mail:

```env
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=noreply@yourdomain.com
EMAIL_PASSWORD=your-mail-password
EMAIL_FROM=noreply@yourdomain.com
FORMS_EMAIL=admin@yourdomain.com
INQUIRIES_EMAIL=admin@yourdomain.com
FORECLOSED_PROPERTIES_EMAIL=admin@yourdomain.com
FORMS_CC_EMAIL=admin@yourdomain.com
```

## 4. Health check

After the Node app is running, verify:

```text
https://api.yourdomain.com/api/health
```

Expected result: JSON with `status: "ok"`.

## 5. Production notes

- The backend stores data in JSON files by default, so `DATA_DIR` must remain writable.
- Forms will not send emails until SMTP credentials are configured.
- The frontend build must be regenerated if you change `VITE_API_BASE_URL`.
- For local development, use `npm run dev` from the repository root after installing dependencies in `frontend/`, `backend/`, and the root.

## 6. After deployment

Use `POST_DEPLOYMENT_CHECKLIST.md` in the repository root as the final verification checklist before you announce the deployment is complete.
