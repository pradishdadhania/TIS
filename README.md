# TIS Engine

One-page public website, private admin dashboard and client portal. Node.js with the built-in SQLite database, and **no npm packages to install**.

## Run it
Requires Node.js 22.13 or newer.

    ADMIN_EMAIL=you@yourdomain.com ADMIN_PASSWORD='a long password' npm start

- Website: http://localhost:3000
- Admin:   http://localhost:3000/admin
- Clients log in from the "Client login" button; their dashboard is /portal.

If you leave `ADMIN_PASSWORD` empty on the first start, a temporary one is printed once in the terminal.
To reset an admin password: `ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run create-admin`
Tests: `npm test`

## Go live
1. Use a host that runs a long-lived Node process **with a persistent disk** (a VPS, or a container service with volumes). Static hosting and serverless platforms will not keep the database.
2. Copy `.env.example` to `.env`. Set `SITE_URL`, `NODE_ENV=production` and the admin details.
3. Put it behind HTTPS (required: login cookies are Secure in production). Behind a reverse proxy, also set `TRUST_PROXY=1`.
4. Back up `data/` and `uploads/` regularly.

Docker: `docker build -t tis-engine .` then
`docker run -p 3000:3000 --env-file .env -v tis-data:/app/data -v tis-uploads:/app/uploads tis-engine`

## Replace before launch
All of this is placeholder and editable in the admin:
- Email, phone, address, opening hours
- Prices and plan features (the figures are invented)
- Portfolio and project artwork ("sample concepts" with made-up brands)
- Company profile, vision and expertise text

## Admin
| Area | What you can do |
|---|---|
| Website content | Edit text, save a draft, preview it, publish |
| Hero banners, Services, Portfolio gallery, Work projects, Plans | Add, edit, delete, publish / unpublish. Saving a published item updates the live site |
| Clients | Add, edit, suspend, delete, set a new password |
| Project requests | Change status and send a note the client sees |
| Enquiries | Track status, keep private notes, delete |

## Not included
- Email: enquiries and requests appear in the dashboard only; no notifications are sent.
- Self-service password reset (an admin sets a new password).
- File attachments on client requests (clients paste a link).
- Online payment.
- A privacy policy. You collect personal data, so add one that fits your country before launch.

## Layout
    server.js          start-up
    src/app.js         routing and security headers
    src/render.js      the public page (server-rendered, one function per section)
    src/resources.js   field definitions that drive admin forms and validation
    src/api/           public, client and admin endpoints
    src/auth.js        password hashing, sessions, roles, rate limits
    public/            styles, scripts, fonts (SIL OFL), sample artwork
