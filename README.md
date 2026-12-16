# Shyam Panhale · Portfolio

[Live on Vercel](https://shyam-panhale-portfolio.vercel.app/) · [Render mirror](https://shyam-panhale-portfolio.onrender.com/)

The site uses HTML, CSS and native JavaScript modules. Both hosts serve `dist/` directly from `main`. There are no packages to install or build steps.

## Local preview

Serve the site over HTTP to load ES modules and the SVG sprite. From the repository root, run

```shell
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost](http://127.0.0.1:8000/).

## Editing the site

- `dist/index.html` contains the page structure, hero, contact form and share metadata.
- `dist/content.js` holds the projects, case studies, skills and achievements. Keep each project's first image as the card cover. Omit `repo` or `live` when there is no public link.
- `dist/gallery.js` handles filtering, the 3D deck, gallery index, details, keyboard navigation and swipe gestures.
- `dist/main.js` handles navigation, appearance, motion, counters, copy feedback and the contact form. The form opens an email draft on the visitor's device. The site has no message database.
- `dist/style.css` contains theme tokens, layouts and motion preferences. The typefaces are Instrument Serif and DM Sans. The font licenses are in `dist/assets/font-licenses.txt`.
- `dist/assets/` contains the portraits, project previews, artwork, certificate, icons and preview image. PTDR-C and Snake use illustrative mockups. The six other projects use screenshots.
- `dist/Shyam_Panhale_Resume.pdf` is the public copy. Check the visible contact line and extracted text for private information when replacing it.

## Release checks

Check both themes at phone and desktop widths. Navigate through the project filters and cards with the keyboard and touch. Open a case study, expand an image and close each layer with Escape. Verify the résumé download and all external links, then check the production page with Lighthouse.
