# Post-Deployment Checklist

This checklist is tailored to the current AFC SME website repository as of March 23, 2026.

Architecture in scope:

- `frontend/`: Vite + React SPA
- `backend/`: Express API
- Storage: JSON files in `backend/data/`
- Auth: custom admin login with bearer-token sessions

## Status summary

| Area | Current status | Notes |
| --- | --- | --- |
| Auth / authorization | Partial | Admin routes are protected, but there is only a single admin trust level and sessions are stored in memory on the server. |
| Input validation / sanitization | Ready | Backend validates and sanitizes admin and public form payloads before processing. |
| CORS | Ready after production env setup | Production safety depends on setting `CORS_ALLOWED_ORIGINS` correctly. |
| Rate limiting | Ready | Login, form submission, and admin mutations are rate-limited per IP. |
| Expiring password reset links | Not applicable today | No password reset flow exists in the current app. |
| Frontend error handling | Partial | There is a global React error boundary, but some forms still fall back to browser `alert()` messages. |
| Database indexes | Not applicable today | The app uses JSON files, not a database. |
| Logging | Partial | Auth logs are persisted, but there is no structured central production logging or alerting in the repo. |
| Alerts | Needs setup | No uptime, error-rate, or mail-failure alerting is configured in code. |
| Rollback | Needs setup | No scripted rollback process exists yet. Treat this as required before calling deployment complete. |

## Checklist

### 1. Auth / authorization

Current implementation:

- Admin API routes require a valid bearer token via `requireSession` in `backend/index.js`.
- Admin credentials are hashed with `scrypt`.
- Session expiry is enforced with `SESSION_TTL_MS`.
- Frontend stores the admin token in `sessionStorage` in `frontend/src/pages/Admin.jsx`.

Post-deploy checks:

- Confirm `/admin` login works with the intended production admin account.
- Confirm `GET /api/admin/properties` returns `401` without a valid token.
- Confirm an expired or cleared session forces the user to log in again.
- Confirm `ADMIN_BOOTSTRAP_USERNAME` and `ADMIN_BOOTSTRAP_PASSWORD` are set only in production secrets, not in committed files.

Watch-outs:

- This is admin-or-public auth only, not role-based access control.
- Sessions are in memory, so restarting the backend logs out active admins.

### 2. Input validation and sanitization

Current implementation:

- Public forms and admin property payloads are sanitized and validated in `backend/index.js`.
- Request body size limits are enforced.
- Uploaded property images are restricted by MIME type and size.

Post-deploy checks:

- Submit invalid emails, phone numbers, and empty required fields to each public form and confirm the API returns `400`.
- Try oversize request bodies and confirm the API returns `413`.
- Try invalid image uploads in admin and confirm they are rejected cleanly.

### 3. CORS

Current implementation:

- Origins are checked against `CORS_ALLOWED_ORIGINS` in `backend/index.js`.
- Unapproved origins receive `403 Origin not allowed`.
- Same-origin requests remain allowed.

Post-deploy checks:

- Confirm `CORS_ALLOWED_ORIGINS` includes the exact production frontend origins, for example `https://yourdomain.com,https://www.yourdomain.com`.
- From the real frontend, confirm API requests succeed.
- From a non-approved origin, confirm API requests are blocked with `403`.
- Check `https://api.yourdomain.com/api/health` and confirm `corsMode` matches the intended setup.

### 4. Rate limiting

Current implementation:

- Login attempts, public form submissions, and admin write endpoints are rate-limited per IP in `backend/index.js`.

Post-deploy checks:

- Repeatedly submit bad admin logins until the API returns `429`.
- Repeatedly submit a public form until the API returns `429`.
- Confirm the `Retry-After` header is present on rate-limited responses.

### 5. Expiring password reset links

Current implementation:

- No password reset feature exists in this repo today.

Post-deploy decision:

- Mark this item `N/A` for the current deployment.
- If you add password reset later, require signed, single-use, expiring links before release.

### 6. Frontend error handling

Current implementation:

- The app is wrapped in a global React error boundary in `frontend/src/App.jsx`.
- The fallback UI is defined in `frontend/src/components/ErrorBoundary.jsx`.
- Some form flows still use browser alerts in:
  - `frontend/src/components/InquiryForm.jsx`
  - `frontend/src/components/ForeclosedPropertyForm.jsx`
  - `frontend/src/pages/Contact.jsx`

Post-deploy checks:

- Confirm the main pages load and render correctly: `/`, `/about`, `/products`, `/properties`, `/calculator`, `/contact`, `/faqs`, `/branches`, `/admin`.
- Submit each public form with intentionally bad input and confirm the user sees a clean failure state.
- Trigger at least one controlled backend failure and confirm the UI does not white-screen.

Recommendation:

- Consider replacing browser `alert()` usage with inline error banners for a more polished production experience.

### 7. Database indexes

Current implementation:

- Not applicable. The app stores data in JSON files, not a relational or document database.

Post-deploy decision:

- Mark this item `N/A` for the current deployment.
- Revisit it immediately if properties, auth logs, or uploads move to PostgreSQL, Supabase, or another database.

### 8. Logging

Current implementation:

- Admin login attempts are stored in `backend/data/auth-log.json`.
- Server-side errors are printed with `console.error`.
- Health info is exposed at `/api/health`.

Post-deploy checks:

- Confirm `backend/data/` remains writable in production.
- Confirm `auth-log.json` is being updated after successful and failed admin logins.
- Confirm backend logs are accessible from the hosting platform after a failure.
- Confirm SMTP failures are visible in logs when email delivery is misconfigured or temporarily unavailable.

Watch-outs:

- There is no structured centralized logging stack in the repo.
- The current docs previously implied auth logs were shown in the admin UI, but the current code only exposes them via the API endpoint.

### 9. Alerts

Current implementation:

- No alerting is configured in this repository.

Required before you call deployment complete:

- Add uptime monitoring for the frontend root URL.
- Add uptime monitoring for `GET /api/health`.
- Add notifications for repeated `5xx` failures, backend crashes, or mail delivery failures.
- Decide who receives the alerts and where they go.

### 10. Rollback

Current implementation:

- No rollback script or documented one-command release restore exists.

Required before you call deployment complete:

- Keep a copy of the last known good frontend build artifact.
- Keep a copy of the last known good backend release and environment settings.
- Back up `backend/data/` before each production release.
- Write down the exact steps to redeploy the previous good version.
- Run one rollback drill and confirm the site and `/api/health` recover quickly.

## Minimum smoke test after deployment

1. Open the live frontend and confirm the main pages render without console-breaking errors.
2. Check `GET /api/health` and confirm it returns `status: "ok"`.
3. Log in at `/admin` with the production admin account.
4. Create, edit, and delete one temporary test property.
5. Submit each public form once with valid data and once with invalid data.
6. Confirm allowed-origin API calls succeed and blocked-origin calls fail.
7. Confirm rate limiting returns `429` when you intentionally exceed limits.
8. Confirm auth logs are written after admin login attempts.
9. Confirm the backend survives a restart and still has access to persistent data.
10. Confirm rollback instructions and backups exist before announcing the deployment as complete.

## Overall readiness

For the current architecture, the website is in decent shape for:

- admin route protection
- input validation
- CORS enforcement
- basic rate limiting
- basic crash fallback UI

It is not fully deployment-complete until you also have:

- production alerting
- a written rollback procedure
- a decision on whether the current logging setup is sufficient for production support
