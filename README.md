# Global Finance Consultancy website (GitHub Pages)

Pure static site: `index.html`, `css/`, `js/`, `assets/`, `content/` and the admin page. No server needed.

## Admin page
Open: `https://YOUR-SITE/admin/ronqvqm3115r/` (keep this address private; it is also marked noindex).

**Log in** with the fixed username and password from `admin/ronqvqm3115r/config.js`.
**First time (once per browser):** enter the repository `owner/name`, branch and a GitHub token. The token is stored only in that browser, encrypted with the admin password.
Create the token once: GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token > Repository access: **Only select repositories** (this one) > Permissions: **Contents: Read and write**.
Important: the username/password only open the panel. Publishing is protected by the GitHub token, so nobody can change the site without it.

### Changing the admin password
Open any page of the site, press F12 > Console, run the line below with your new password, then paste the printed `salt` and `hash` into `config.js` and commit it. Use 12+ random characters; the hash is public in the repository.
```
(async(p)=>{const s=crypto.getRandomValues(new Uint8Array(16)),k=await crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]),b=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:s,iterations:310000,hash:"SHA-256"},k,256)),e=u=>btoa(String.fromCharCode(...u));console.log('salt:"'+e(s)+'", hash:"'+e(b)+'"')})("YOUR NEW PASSWORD")
```
After a password change, each browser asks once to reconnect the GitHub token.

## Two admin accounts
`admin` (original password) and `admin2` (under `more` in `config.js`). Each browser connects its GitHub token once per account. To change admin2's password, run the line above and paste the values into its entry.

## What it publishes
Each save is a commit to `content/blogs.json`, `content/services.json`, `content/jobs.json` or `content/notices.json`. GitHub Pages shows it after about 1-2 minutes.
- Services: edit any original service or add new ones (cards, menus, footer, service page, enquiry list). Deleting an edit restores the original
- Blogs: Blog page, home "Latest insights", article pages
- Hiring: Careers page (nav + top bar + footer) with Apply button
- Notices: bar at the top of the site
Drafts / closed jobs / hidden notices are not shown.

## WhatsApp
Set your number in `js/app-11.js` (`WA_NUMBER`, country code + digits, e.g. 919876543210). It drives the top-bar link, the footer button and the floating icon.

## Edit points
Original services `const S` in `js/data.js` / page text `const D` in `js/app-01.js`; built-in sample blogs `BP0` in `js/app-08.js`.

## 404
Unknown links such as `#xyz`, `#service-99` or `#blog-missing` show a 404 page inside the site. `404.html` handles unknown URL paths on GitHub Pages.
