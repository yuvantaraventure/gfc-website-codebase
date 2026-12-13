# Global Finance Consultancy website

Static single-page site (no build step).

- `index.html` – markup, SEO meta and JSON-LD
- `css/styles.css` – all styles
- `js/app-XX.js` – scripts, loaded in order (service data and routing first, blog, header)
- `assets/` – images

Open `index.html` in a browser, or upload the folder to any static host.

Edit points: service data is `const S` / page text `const D` in the first scripts; blog posts are `const BP` in the blog script; the WhatsApp number is set once at the top of `js/app-10.js` (`WA_NUMBER`, international format, digits only) and updates every WhatsApp link (header, mobile menu, floating button, contact section, footer). `css/polish.css` is the final styling layer.
