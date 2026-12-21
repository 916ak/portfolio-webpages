# Akshada Thorat Portfolio

Static portfolio website for Akshada Thorat, a brand and marketing strategist based in Pune, India.

The site is a static HTML, CSS, and JavaScript project. It does not use a backend, database, or server-side rendering. GitHub Pages can publish the files as they are.

## Folder structure

```
portfolio webpages/
├── index.html                 Homepage
├── work/                      Case-study pages
│   ├── pomoro.html
│   ├── elle-decor.html
│   ├── internships.html
│   └── house-of-iris.html
├── css/
│   ├── styles.css             Compiled production CSS
│   ├── gallery.css            Reusable gallery styles
│   ├── pomoro.css             Pomoro case-study layout
│   ├── elle-decor.css         ELLE Decor case-study layout
│   ├── internships.css        Internships case-study layout
│   ├── house-of-iris.css      House of Iris case-study layout
│   └── case-study.css         Retained legacy stylesheet, not used by live pages
├── js/
│   ├── nav.js                 Header, mobile menu, and navigation state
│   ├── home.js                Homepage interactions
│   └── gallery.js             Reusable gallery behaviour
├── images/                    Production photographs and homepage images
├── src/input.css              Tailwind source CSS
├── reference/code.html        Original Stitch export backup
├── package.json
├── package-lock.json
└── tailwind.config.js
```

The six original source-image folders sit outside this project folder and are not part of the website repository.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Rebuild CSS after changing Tailwind classes or `src/input.css`:

```bash
npm run build:css
```

To watch for CSS changes during development:

```bash
npm run watch:css
```

3. Serve the project folder with any static file server. From this directory, one option is:

```bash
npx --yes serve .
```

Then open the local URL shown in the terminal, usually `http://localhost:3000`.

The compiled `css/styles.css` file is already included, so a local preview does not require a CSS rebuild unless styles are being changed.

## GitHub Pages deployment

This site is ready to publish as a static GitHub Pages project. GitHub Pages does not need to run `npm install` or a CSS build, because the compiled CSS is committed with the site.

1. Create a GitHub repository whose root is this `portfolio webpages` folder.
2. Push the production files, including HTML, CSS, JavaScript, images, `package.json`, and `package-lock.json`.
3. In the repository settings, open **Pages**.
4. Set the source to deploy from the `main` branch and the `/ (root)` folder.
5. Save, then wait for GitHub Pages to publish the site.

Use relative links only. Do not add localhost URLs, local filesystem paths, or server-only features.

## Notes

- Keep `css/styles.css` in the repository. It is the production stylesheet.
- Do not commit `node_modules/`.
- `reference/code.html` is retained as the original Stitch export backup and is not part of the live site navigation.
