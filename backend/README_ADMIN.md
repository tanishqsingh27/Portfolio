Admin setup

- For secure setups, set the `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables before starting the backend.
  - Example (Windows PowerShell):

```powershell
$env:ADMIN_EMAIL = "admin@example.com"
$env:ADMIN_PASSWORD = "your-strong-password"
mvn -f backend/pom.xml spring-boot:run
```

- If `ADMIN_PASSWORD` is not provided, the app will generate a strong password on first run and write it to `backend-admin-password.txt` in the `backend/` folder. That file is ignored by git.

- After starting the app, test login:

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"<password-from-file-or-env>"}'
```

- For production: always set `ADMIN_PASSWORD` via environment variables or a secrets store. Do NOT commit passwords into the repository.
