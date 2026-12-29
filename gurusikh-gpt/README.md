# GuruSikh GPT

`index.html` is the finished app: one file that works offline. Open it in a browser or host it anywhere.

| To change | Edit |
| --- | --- |
| Header, sidebar, colours | `src/template.html` |
| Itihaas, moods, common questions | `src/content.js` |
| Screens and behaviour | `src/app.js` |
| Which banis or tuks are included | `tools/extract-bani.py` |

Then run `npm install` once and `npm run build`. Don't edit `index.html` directly; the build replaces it.

To regenerate `data/bani.json`, run `npm pack @shabados/database@4.8.7`, unpack it, then
`python3 tools/extract-bani.py <path>/build/database.sqlite && node tools/to-unicode.cjs`.

## Credits

- Gurbani text, vishraams, transliteration and translations: [Shabad OS Database](https://github.com/shabados/database) 4.8.7, CC BY-SA 4.0. `data/bani.json` is an adapted extract and stays under that licence.
- Nanakshahi dates: nanakshahi-js 9.0.1, MPL-2.0. Icons: Lucide, ISC. Fonts: Inter and Noto Sans Gurmukhi, OFL 1.1.

"Ask" uses Claude only where the page is hosted as a Claude artifact. Anywhere else it falls back to the built-in guide.
