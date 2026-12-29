// Inlines everything into one offline page: index.html
const fs = require('fs'), { execFileSync } = require('child_process'), R = f => fs.readFileSync(f, 'utf8')
const b64 = f => fs.readFileSync('node_modules/' + f).toString('base64')
const app = R('src/app.js'), content = R('src/content.js'), template = R('src/template.html')
const css = execFileSync('node_modules/.bin/tailwindcss', ['-i', 'src/tailwind.css', '--minify'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString()
const face = (n, f, w, r) => `@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(f)}) format('woff2');unicode-range:${r}}`
const fonts = face('Noto Sans Gurmukhi', '@fontsource-variable/noto-sans-gurmukhi/files/noto-sans-gurmukhi-gurmukhi-wght-normal.woff2', '100 900', 'U+0951-0952,U+0964-0965,U+0A01-0A76,U+200C-200D,U+25CC,U+262C') +
  face('Inter', '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', '100 900', 'U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212')
const names = new Set([...(app + content + template).matchAll(/(?:icon\(|icon: |data-icon=")['"]?([a-z0-9-]+)['"]/g)].map(m => m[1]))
for (const n of ['play', 'pause', 'sun', 'moon']) names.add(n)
const icons = {}
for (const n of names) icons[n] = R(`node_modules/lucide-static/icons/${n}.svg`).replace(/<!--.*?-->/s, '').replace(/^[\s\S]*?<svg[\s\S]*?>|<\/svg>/g, '').replace(/\s+/g, ' ').trim()
const put = { FONTS: fonts, TAILWIND: css, NANAKSHAHI: R('node_modules/nanakshahi/dist/browser.min.js'), BANI: R('data/bani.json').replace(/</g, '\\u003c').trim(), CONTENT: content, APP: app }
let out = template.replace('/*__ICONS__*/0', () => JSON.stringify(icons)).replace('/*__BANI__*/0', () => put.BANI)
for (const k of ['FONTS', 'TAILWIND', 'NANAKSHAHI', 'CONTENT', 'APP']) out = out.replace(`/*__${k}__*/`, () => put[k])
fs.writeFileSync('index.html', out)
console.log('index.html', (out.length / 1024 | 0) + 'K chars', Object.keys(icons).length, 'icons')
