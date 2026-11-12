# Sandile Nkosi — Portfolio

A single-page developer portfolio built with plain HTML, CSS and JavaScript, styled as a code editor (tab bar navigation, terminal-style hero, comment-style section labels). The contact form is wired up to a small Node.js + Nodemailer backend so messages get emailed straight to you.

## Structure

```
portfolio/
├── index.html          → the whole site (all sections)
├── style.css            → design system + animations
├── script.js             → typing animation, scroll reveal, contact form logic
├── assets/
│   └── sandile.jpeg      → your photo
└── server/                → contact form backend
    ├── server.js
    ├── package.json
    └── .env.example
```

## 1. Running the site itself

Just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```bash
cd portfolio
npx serve .
```

## 2. Setting up the contact form email backend

The contact form posts to `http://localhost:3000/send`, which sends you an email using Nodemailer + Gmail.

1. Go into the `server` folder and install dependencies:
   ```bash
   cd portfolio/server
   npm install
   ```

2. Create a real `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

3. Get a **Gmail App Password** (do NOT use your normal Gmail password):
   - Turn on 2-Step Verification on your Google account: https://myaccount.google.com/security
   - Visit https://myaccount.google.com/apppasswords
   - Generate a password for "Mail" → copy the 16-character code
   - Paste it into `.env` as `EMAIL_PASS`, and set `EMAIL_USER=sandilenkosi267@gmail.com`

4. Start the server:
   ```bash
   npm start
   ```
   You should see:
   ```
   ✓ Mail transporter ready
   ✓ Server listening on http://localhost:3000
   ```

5. Open `index.html` (with the server running) and submit the contact form — you'll receive the message in your Gmail inbox, with `replyTo` set to the sender's email so you can reply directly.

## 3. Deploying for real

- **Frontend**: deploy `index.html`, `style.css`, `script.js`, and `assets/` to any static host (Netlify, Vercel, GitHub Pages, your own hosting).
- **Backend**: deploy the `server/` folder to a Node host (Render, Railway, Fly.io, etc.), set the same environment variables there, and update `CONTACT_ENDPOINT` in `script.js` to point at the deployed server's URL instead of `localhost:3000`.

## Customizing

- **Projects**: edit the `<article class="project-card">` blocks in `index.html` — swap in screenshots, GitHub links, and live-site links as you build more.
- **Certificates**: add more `.cert-card` blocks in the Certificates section as you earn them.
- **Colors/fonts**: all design tokens live at the top of `style.css` under `:root`.
