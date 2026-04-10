# Admin Guide (Foreclosed Properties)

This guide reflects the current setup as of March 2026. No default admin password is shipped in the codebase.

## 1. Start the app

From the repository root, install dependencies in each app:

```bash
npm install
```

```bash
cd frontend && npm install
```

```bash
cd backend && npm install
```

Then start the site from the repository root:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Admin page: `http://localhost:5173/admin`

## 2. Login credentials

Use one of these approaches:

- Provide `ADMIN_BOOTSTRAP_USERNAME` and `ADMIN_BOOTSTRAP_PASSWORD` in your server environment before first start.
- Or keep a pre-created `backend/data/admin-users.json` file.

Notes:

- The bootstrap password must be at least 12 characters.
- Admin sessions are stored in browser `sessionStorage`, so logging out or closing the browser tab clears the session.
- For production, use a real admin email or username and a strong unique password.

## 3. Manage properties (non-technical flow)

On `/admin`:

1. Click a property on the left to edit it.
2. Or click `+ New` to add one.
3. Fill in the form fields.
4. Upload property images using `Property Image Upload` (optional, up to 15 images).
5. Click `Save Changes` or `Add Property`.
6. Use `Delete` to remove a property.

Changes are saved in:

- `backend/data/properties.json`

The public `Foreclosed Properties` pages automatically read from this backend.
The first uploaded image is used as the main card image in listings.

## 4. Credential login logging

Every admin login attempt is logged with:

- timestamp
- username
- success/failed result
- IP address
- user agent

Stored in:

- `backend/data/auth-log.json`

The backend also exposes these entries through `GET /api/admin/auth-logs` for any future admin UI integration.

## 5. Important security note

Login activity is logged, but passwords are **not** stored in logs.
