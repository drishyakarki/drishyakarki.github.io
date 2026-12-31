# drishyakarki.com.np

Personal portfolio of Drishya Karki. Plain HTML, CSS and JavaScript, with no build step.

## Updating the site

Papers, projects, experience, education, updates and skills all live in `content.js`. Edit that file, commit and push. The same lists feed the home page and the separate pages.

To preview, open `index.html` in a browser.

## Files

| File | Purpose |
|---|---|
| `content.js` | The content you will change most often |
| `index.html` | Home page with every section |
| `about.html`, `research.html`, `projects.html`, `skills.html`, `contact.html` | Separate pages |
| `404.html` | Shown when a page does not exist |
| `script.js` | Renders the content, menu and contact form |
| `pitch.js` | The interactive football pitch on the home page |
| `style.css` | Styles |
| `dk.webp`, `share.png`, `favicon.svg`, `apple-touch-icon.png` | Photo, link preview image and icons |
| `outfit.woff2`, `OFL.txt` | The Outfit font and its license |
| `CNAME` | Custom domain for GitHub Pages |

## Security

Every page has a Content Security Policy that only allows files from this site and requests to EmailJS. If you add an outside script, font or image, it will be blocked until you add its address to the policy in each HTML file.

The EmailJS IDs in `script.js` are public by design. Never put a password or private key in this repository.

---

Originally designed by Ishor Acharya for Drishya Karki.
