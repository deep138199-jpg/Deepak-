"""Builds data/bani.json from the Shabad OS database (npm: @shabados/database@4.8.7).
Usage: python3 tools/extract-bani.py path/to/database.sqlite   (then node tools/to-unicode.cjs)
No Gurbani is typed by hand anywhere in this project; it all comes through here."""
import json, sqlite3, sys
c = sqlite3.connect(sys.argv[1])
BANIS = [  # slug, database id
    ('japji', 1), ('jaap', 2), ('savaiye', 3), ('chaupai', 4), ('anand', 5), ('rehras', 7), ('sohila', 11),
    ('ardas', 14), ('sukhmani', 12), ('salok-m9', 15), ('shabad-hazare', 16), ('lavan', 25)]
# Single tuks for the daily card and Chardi Kala: mood -> database line ids
TUKS = {'peace': ['D7PD', '9K70'], 'thanks': ['NGMS', '2GYN', 'YDNT'], 'hard': ['LHJ7', 'E7GV'],
        'alone': ['Z58C', 'CE6X', 'PE40', '5DWW'], 'anger': ['A5WD', 'XQU9', '2M6Y'],
        'courage': ['NB48', 'K44G'], 'purpose': ['Y0C8', '83GC', 'CCAN', 'HF26', '44WN']}
lines, index = [], {}
def add(line_id):
    if line_id in index: return index[line_id]
    g, page, typ, src, writer = c.execute('''select l.gurmukhi, l.source_page, l.type_id, s.source_id, w.name_english
        from lines l join shabads s on s.id=l.shabad_id join writers w on w.id=s.writer_id where l.id=?''', (line_id,)).fetchone()
    tl = dict(c.execute('select language_id, transliteration from transliterations where line_id=?', (line_id,)))
    en = c.execute('''select translation from translations where line_id=? and translation_source_id in (1,7,9)''', (line_id,)).fetchone()
    index[line_id] = len(lines)
    lines.append([g, tl.get(1, ''), tl.get(4, ''), en[0] if en else '', src, page, typ or 0, writer])
    return index[line_id]
out = {'banis': {}}
for slug, bid in BANIS:
    name = c.execute('select name_gurmukhi from banis where id=?', (bid,)).fetchone()[0]
    ids = [r[0] for r in c.execute('''select b.line_id from bani_lines b join lines l on l.id=b.line_id
        where b.bani_id=? order by b.line_group, l.order_id''', (bid,))]
    out['banis'][slug] = {'name': name, 'lines': [add(i) for i in ids]}
out['tuks'] = {m: [add(i) for i in ids] for m, ids in TUKS.items()}
out['sources'] = {r[0]: r[1] for r in c.execute('select id, name_english from sources')}
out['lines'] = lines
json.dump(out, open('data/bani.ascii.json', 'w'), ensure_ascii=False)
print(len(lines), {k: len(v['lines']) for k, v in out['banis'].items()})
