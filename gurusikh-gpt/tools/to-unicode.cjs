// Converts the database's font-encoded Gurmukhi to Unicode with gurmukhi-utils and tidies transliterations.
const fs = require('fs'), { toUnicode } = require('gurmukhi-utils')
const d = JSON.parse(fs.readFileSync('data/bani.ascii.json'))
const tidy = s => s.replace(/[;,.|॥]/g, '').replace(/\s+/g, ' ').trim()
for (const b of Object.values(d.banis)) b.name = toUnicode(b.name)
d.lines = d.lines.map(([g, r, h, e, ...x]) => [toUnicode(g), tidy(r), h.replace(/[;,.]/g, '').trim(), e.trim(), ...x])
fs.writeFileSync('data/bani.json', '{\n"banis":' + JSON.stringify(d.banis) + ',\n"tuks":' + JSON.stringify(d.tuks) + ',\n"sources":' + JSON.stringify(d.sources) + ',\n"lines":[\n' + d.lines.map(l => JSON.stringify(l)).join(',\n') + '\n]}\n')
fs.unlinkSync('data/bani.ascii.json')
