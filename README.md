# Dilki Tharushika — Portfolio Site

A dark, security-themed personal portfolio built with plain HTML, CSS and JavaScript
(no frameworks, no build step). Includes a rule-based "SecBot" chat assistant that
answers visitor questions about you using keyword matching — fully client-side, no
API key required.

## Files
- `index.html` — page structure and content
- `style.css` — all styling (dark theme, layout, animations)
- `script.js` — nav behavior, scroll-spy, and the SecBot chatbot logic
- `assets/profile-photo.svg` — placeholder photo, **replace with a real photo**
- `assets/Dilki_Tharushika_CV.pdf` — **add your actual CV here** (the download
  button in the hero links to this exact filename)

## Before you deploy — replace these placeholders
Search `index.html` for the following and swap in your real details:

1. **Photo**: replace `assets/profile-photo.svg` with a real image, e.g.
   `assets/profile-photo.jpg`, and update the `src` on the `<img id="profileImg">` tag.
2. **CV**: drop your resume into `assets/Dilki_Tharushika_CV.pdf` (or update the
   `href` on the "Download CV" button to match your filename).
3. **Education**: the A/L school name and stream/results (marked with HTML comments).
4. **Projects**: the three project cards have placeholder descriptions and `href="#"`
   links — swap in your real GitHub repo links and live demo URLs.
5. **Achievements**: the three log entries are placeholders — replace with your
   real certificates, awards, or events.
6. **Contact**: update the email address and GitHub/LinkedIn URLs in the
   `contact` section (search for `yourusername` and `example.com`).
7. **SecBot's answers**: edit the `KB` object near the top of `script.js` if you
   want the chatbot's answers to match whatever you change above.

## Running locally
Just open `index.html` in a browser — no server or build tools needed.

## Deploying
**GitHub Pages**
1. Create a new GitHub repository and push these files to it.
2. Go to the repo's Settings → Pages → set the source to your main branch.
3. Your site will be live at `https://yourusername.github.io/repo-name/`.

**Vercel**
1. Create a free Vercel account and install the Vercel CLI, or connect your
   GitHub repo directly on vercel.com.
2. Since this is a static site, no build settings are needed — deploy as-is.
3. Vercel will give you a live `https://your-project.vercel.app` URL.

Once deployed, paste the live link into a Word document, save it as a PDF, and
submit that PDF per your assignment's submission guidelines.
