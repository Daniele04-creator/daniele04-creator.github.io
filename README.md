# Daniele De Blasio

[Portfolio](https://daniele04-creator.github.io/) · [Privacy RAG](https://daniele04-creator.github.io/#projects) · [Certificates](https://daniele04-creator.github.io/#certificates) · [Tech stack](https://daniele04-creator.github.io/#techstack)

A personal portfolio covering my computer science studies, AI work and credentials. The [Privacy RAG demo](https://github.com/Daniele04-creator/privacy-preserving-rag-thesis) uses a fictional repair order to illustrate how temporary aliases work. The example runs in the browser.

## Local preview

Run this command at the repository root, then open [localhost](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

GitHub Pages serves the root of `main` directly. The site uses HTML, CSS and JavaScript modules with self-hosted fonts, icons and certificates. It requires no build step. The contact form opens a Gmail draft for the visitor to review and send.

## Maintenance

- Edit `index.html` for the introduction, academic timeline and contact details.
- Update `catalog.js` for certificates and technologies. The summary counts are calculated from the displayed entries.
- Keep downloadable files and previews in `assets/`. Check their relative paths and capitalization before publishing.
- Use `site.js` for interactions and `site.css` for layout, transitions and reduced motion.

## Credits

Visual inspiration from [Gregor Allen Mondragon’s portfolio](https://github.com/GregorMondragon/Portfolio-Website). This site is an independent implementation. Third-party asset credits and license terms are in [NOTICE.txt](NOTICE.txt).
