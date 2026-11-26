# Secrets checklist (production)

Fill these **before** first deploy. Never commit real values.

| Variable | Purpose | How to set |
|---|---|---|
| `AUTH_SECRET` | NextAuth signing key | `openssl rand -base64 48` |
| `ADMIN_PASSWORD` | CMS login | Strong password, not `Admin@123456` |
| `ADMIN_EMAIL` | CMS login email | Prefer domain mailbox |
| `AUTH_URL` | Canonical auth URL | `https://vinfastcongnghexanh.vn` |
| `NEXT_PUBLIC_SITE_URL` | Public URL / sitemap / policies | `https://vinfastcongnghexanh.vn` |
| `DATABASE_URL` | SQLite absolute path | `file:/var/www/vinfast-cnx/data/prod.db` |

## After go-live

1. Log in `/admin/login` and confirm CMS works.
2. Change admin password again from a secure channel if the first password was shared.
3. Backup `/var/www/vinfast-cnx/data/prod.db` daily.
4. When MoIT issues the badge link, set `NEXT_PUBLIC_MOIT_VERIFY_URL` and rebuild/restart.
