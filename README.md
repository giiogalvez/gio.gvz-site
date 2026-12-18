# Giovanni Galvez | Security operations and threat intelligence

[Portfolio](https://giogalvez.com/) · [TSS CTI Console](https://github.com/giiogalvez/tss-cti-platform) · [Competition reports](https://giogalvez.com/#results)

The site is static HTML, CSS and JavaScript. GitHub Pages serves the root of the main branch with a custom domain in `CNAME`. No build or third-party scripts are needed.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and open [the local site](http://127.0.0.1:8000/). Use localhost or HTTPS for the optional Web Crypto puzzle.

## Updating the portfolio

- List Triadic Security Solutions first in Experience as Threat Intelligence & Network Security Analyst (Independent), January 2025–present. Show decisions and verified outcomes, identify simulations and distinguish independent work from paid tenure in `index.html` and the public `Giovanni-Galvez-Resume.pdf`. Keep private contact information and references out of the public files.
- Add original Cyber Skyline screenshots under `assets/evidence/ctf/ncl/` and link each result in the table. Check the bracket, season, score and ranking against the screenshot.
- Project summaries and expandable descriptions live in `index.html`. The navigation and project filters use `app.js`. The core portfolio is readable with JavaScript disabled.
- The optional Operator Vault is a static puzzle. All files in `vault/` are public. Its browser-side hashes and session flag provide no access control. Never use real credentials or store confidential information in the vault.
- Check mobile and desktop navigation, the resume download, all eight reports, the project filters and the puzzle before publishing.
