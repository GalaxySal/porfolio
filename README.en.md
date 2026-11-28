# Nazım Pala · Personal portfolio

[Türkçe](README.md)

A personal portfolio site laid out as a personnel file: a kraft cover, folder tabs, and document-style sections. Available in Turkish and English.

## Tech

- HTML and CSS
- TypeScript. The only added dependency is the `typescript` compiler (a development dependency).
- No runtime libraries. Icons and the logo are inline SVG.

## Project structure

| Path | Contents |
|---|---|
| `index.html` | Page structure and content |
| `css/style.css` | Styles. Fonts load from the `fonts/` folder |
| `src/main.ts` | Age calculation, language switch, section tracking |
| `js/main.js` | Compiled output of `src/main.ts`. Kept in the repository for deployment |
| `fonts/` | Newsreader and IBM Plex Mono (SIL Open Font License) and their license texts |
| `favicon.svg` | Site icon |
| `PRODUCT.md` | Product record: audience, content sources, constraints |
| `DESIGN.md` | Design system: colors, type scale, components |

## Development

Requirements: Node.js and npm.

```bash
npm install
npm run build
```

`npm run build` compiles `src/main.ts` into `js/main.js`. The page uses an ES module, so open it through a local server rather than by double-clicking the file:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Updating content

- Text lives in `index.html`. Every string is bilingual, written as `<span lang="tr">` and `<span lang="en">`. When you add new text, add both languages. The language switch shows one and hides the other.
- Age is calculated from the birth date in the `BIRTH` constant in `src/main.ts`. Run `npm run build` after changing it.
- Projects are in the `projeler` section of `index.html`. Each project is a card.
- The email address and phone number are stored base64-encoded in `src/main.ts`, so the HTML contains no plain-text contact details. To change them, encode the new value with `printf 'address@example.com' | base64` and put it in the `CONTACT` constant.
- Run `npm run build` after any change to `src/main.ts`, because the browser loads `js/main.js`.

## Deployment

The site is static.

- **Vercel:** framework preset "Other". Build command `npm run build` (or leave it empty). Output directory `.` (the root).
- **Netlify:** publish directory `.`. No build command is needed, because `js/main.js` is already committed.

## License

The code is released under the MIT License. See `LICENSE`.

Personal content is not covered by this license: CV details, contact information, the text, and the drawn profile figure. Reusing them requires permission.

The fonts are under the SIL Open Font License. Their license texts are in `fonts/`.
