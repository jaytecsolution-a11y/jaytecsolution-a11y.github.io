# JayTech Solutions website

A one-page website in plain HTML, CSS and JavaScript. It needs no build step: open `index.html` in a browser to view it.

## Files
| File | What's in it |
|---|---|
| `index.html` | All page content (text, sections, links) |
| `assets/css/style.css` | Design. Colours are at the top (`--cyan`, `--blue`, …) |
| `assets/js/main.js` | Menu, tabs, gallery, contact form. `CONTACT_EMAIL` is at the top |
| `assets/img/` | Logo, banner and POS screenshots (WebP) |

## Common updates
- **Add WhatsApp:** in `index.html`, search for `Coming soon` and replace it with
  `<a href="https://wa.me/94XXXXXXXXX" target="_blank" rel="noopener">+94 XX XXX XXXX</a>`.
- **Change the email:** in `index.html`, search and replace `jaytecsolution@gmail.com`. Also change `CONTACT_EMAIL` in `assets/js/main.js`.
- **Add prices:** add a new `<section>` before the FAQ, and update the "How much does it cost?" answer.
- **Rename a POS product:** search for `JayTech Quick POS` or `JayTech Retail POS` in `index.html`.

## Contact form
The form opens the visitor's email app with their message already filled in. To receive messages without that step,
connect a free form service (for example Formspree or Web3Forms) and change the submit code in `main.js`.

## Publishing for free
- **GitHub Pages:** push this folder to a repository and turn on Pages (the Quick POS demo is already hosted this way).
- **Netlify:** drag and drop the folder at app.netlify.com/drop.
- A custom domain (e.g. `jaytech.lk`) can be connected to either.
