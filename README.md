# Global Finance Consultancy website

Static front end (`index.html`, `css/`, `js/`, `assets/`) plus a small Node server (`server.js`, no npm packages)
that adds the **admin panel** for blogs, job openings and notices.

## Run it
Needs Node 18+.

    ADMIN_PASSWORD='choose-a-strong-password' node server.js      # first run creates the admin account
    # open http://localhost:3000   and   http://localhost:3000/admin/

- Username is `admin` (override with `ADMIN_USER`). If you leave `ADMIN_PASSWORD` out, a random password is printed once.
- Change the password inside the admin panel (Account tab), or reset it: `node server.js reset-password 'new-password-here'`
- `PORT=8080` changes the port. `DATA_DIR=/path` moves the data folder.
- Everything you publish is stored in `data/content.json` (and the login in `data/admin.json`). Back up `data/`. It is never served publicly.
- Put it behind HTTPS (Nginx/Caddy/Render/Railway etc.). The login cookie is HttpOnly + SameSite=Strict and gets `Secure` automatically over HTTPS.

## What the admin can post
- **Blogs** appear on `#blog`, the home "Latest insights" strip and as full article pages. Built-in sample articles stay below yours.
- **Hiring** appears on the new `#careers` page (nav "Careers" + top-bar link) with an Apply button (email or link).
- **Notices** show as a bar at the very top of the site.
Drafts / closed jobs / hidden notices are not shown publicly.

## Plain static hosting
If you upload only the static files (no Node), the site still works; admin content just won't load and the Careers page shows a "send your CV" message.

## Edit points
Service data `const S` / page text `const D` in `js/app-01.js`; built-in blog posts `BP0` in `js/app-08.js`; phone numbers are placeholders (search "00000").
