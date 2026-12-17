"""'Pind Da Gaayak': a 3-part story series that promotes Social Partner Digital.

Each part is a list of scenes. A scene has a graphic and lines.
A line is (speaker, caption, spoken):
- speaker: key in SPEAKERS (voice pitch + name tag on screen)
- caption: Roman Punjabi shown on screen; *stars* mark the accent word(s)
- spoken: Devanagari text the voice reads
The story is fiction; the promo card says so in small text.
"""

PHONE = '6239389580'
PHONE_SAY = 'छह दो तीन नौ, तीन आठ नौ, पाँच आठ शून्य'

# pitch: voice pitch factor (tempo kept), color: name-tag colour, face: avatar emoji
SPEAKERS = {
    'narrator': {'name': '', 'pitch': 1.0, 'color': '#FFB020', 'face': ''},
    'guri': {'name': 'Guri', 'role': 'Pind da gaayak', 'pitch': 1.04, 'color': '#FFB020', 'face': '👳🏽‍♂️'},
    'bapu': {'name': 'Bapu ji', 'role': 'Guri de Bapu', 'pitch': 0.86, 'color': '#F87171', 'face': '👴🏽'},
    'bebe': {'name': 'Bebe', 'role': 'Guri di Bebe', 'pitch': 1.16, 'color': '#F0ABFC', 'face': '👵🏽'},
    'jassa': {'name': 'Jassa', 'role': 'Editor · yaar', 'pitch': 1.09, 'color': '#38BDF8', 'face': '🧑🏽‍💻'},
    'lucky': {'name': 'Lucky', 'role': 'Farming vlogger', 'pitch': 1.0, 'color': '#4ADE80', 'face': '🧑🏽‍🌾'},
    'simran': {'name': 'Simran', 'role': 'Makeup vlogger', 'pitch': 1.24, 'color': '#FB7185', 'face': '👩🏽'},
    'bunty': {'name': 'Bunty', 'role': 'Comedy reels', 'pitch': 1.13, 'color': '#FACC15', 'face': '😂'},
    'sarpanch': {'name': 'Sarpanch ji', 'role': 'Pind de Sarpanch', 'pitch': 0.9, 'color': '#A78BFA', 'face': '🧔🏽‍♂️'},
    'caller': {'name': 'Unknown · Chandigarh', 'role': 'Phone call', 'pitch': 0.95, 'color': '#22D3EE', 'face': '📞'},
    'producer': {'name': 'Producer', 'role': 'Music company · Chandigarh', 'pitch': 0.95, 'color': '#22D3EE', 'face': '🧑🏽‍💼'},
}

PROMO = {
    'kind': 'promo',
    'name': 'Social Partner Digital',
    'big': '1 Lakh Views',
    'price': '₹4000',
    'points': ['Google Ads views · saste rate', 'Punjab display · State display', 'Skip ads · Punjab targeting', 'Real audience tak gaana'],
    'phone': PHONE,
}

PARTS = [
    # ───────────────────────── PART 1 ─────────────────────────
    {
        'id': 'story-1',
        'part': 1,
        'title': 'Aakhri Mauka',
        'music': 'sad',
        'scenes': [
            {'mood': 'tense', 'graphic': {'kind': 'hook', 'icon': '🛂', 'kicker': 'PIND KOTLI KALAN · PUNJAB', 'big': '7 din…\nte ik *sapna*'},
             'lines': [
                 ('bapu', 'Bas Guri! *Bahut* gaa leya.', 'बस गुरी! बहुत गा लेया।'),
                 ('bapu', 'Sunday tak kuch nahi hoya, taan *Canada* di ticket pakki!', 'संडे तक कुछ नहीं होया, तां कनेडा दी टिकट पक्की!'),
             ]},
            {'mood': 'night', 'graphic': {'kind': 'video', 'song': 'Pind Diyan Gallan', 'channel': 'Guri Official', 'ago': '3 mahine pehlan', 'from': 312, 'to': 312, 'bad': True},
             'lines': [
                 ('guri', 'Mera gaana *Pind Diyan Gallan*…', 'मेरा गाना, पिंड दियां गल्लां।'),
                 ('guri', '3 mahine ho gaye, views sirf *312*.', 'तिन्न महीने हो गए, व्यूज़ सिर्फ़ तीन सौ बारह।'),
                 ('guri', 'Pind de bande vi *nahi* sunde.', 'पिंड दे बंदे वी नहीं सुनदे।'),
             ]},
            {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Chhat · raat 11 vaje', 'cast': ['guri', 'bebe']},
             'lines': [
                 ('bebe', 'Puttar, teri awaaz vich *jaan* aa…', 'पुत्तर, तेरी आवाज़ विच जान आ।'),
                 ('bebe', 'bas lokan tak *pahunchi* nahi.', 'बस लोकां तक पहुंची नहीं।'),
             ]},
            {'mood': 'hope', 'graphic': {'kind': 'dialog', 'place': '📍 Jassa bhajda aaya', 'cast': ['guri', 'jassa']},
             'lines': [
                 ('jassa', 'Oye Guri! *Lucky* ne dasseya…', 'ओए गुरी! लक्की ने दस्सेया।'),
                 ('jassa', '*Social Partner Digital*, gaana sidha Punjab de lokan tak!', 'सोशल पार्टनर डिजिटल, गाना सिद्धा पंजाब दे लोकां तक!'),
                 ('guri', 'Bahut *paise* lagde honge yaar…', 'बहुत पैसे लगदे होणगे यार।'),
                 ('jassa', '*1 lakh views* sirf ₹4000 vich!', 'इक लख व्यूज़, सिर्फ़ चार हज़ार रुपये विच!'),
             ]},
            {'mood': 'promo', 'graphic': PROMO,
             'lines': [
                 ('narrator', '*Social Partner Digital* naal', 'सोशल पार्टनर डिजिटल नाल,'),
                 ('narrator', 'Google Ads views, bahut *saste rate* te.', 'गूगल ऐड्स व्यूज़, बहुत सस्ते रेट ते।'),
                 ('narrator', 'Punjab display, state display, *skip ads*.', 'पंजाब डिस्प्ले, स्टेट डिस्प्ले, स्किप ऐड्स।'),
                 ('narrator', 'Hune message karo: *6239389580*', 'हुणे मैसेज करो: ' + PHONE_SAY),
             ]},
            {'mood': 'tense', 'graphic': {'kind': 'cliff', 'icon': '💰', 'kicker': 'GURI DI GULLAK · ₹4000', 'next': 2},
             'lines': [
                 ('guri', 'Eh paise *Canada* di file layi si…', 'एह पैसे कनेडा दी फ़ाइल लई सी।'),
                 ('guri', 'je eh vi gaye, taan sab *khatam*.', 'जे एह वी गए, तां सब ख़तम।'),
                 ('narrator', 'Guri ne *risk* le leya… agge ki hoya?', 'गुरी ने रिस्क ले लेया। अग्गे की होया?'),
                 ('narrator', 'Dekho *Part 2*!', 'देखो पार्ट टू!'),
             ]},
        ],
    },
    # ───────────────────────── PART 2 ─────────────────────────
    {
        'id': 'story-2',
        'part': 2,
        'title': 'Pind Ch Hungama',
        'music': 'up',
        'scenes': [
            {'mood': 'hope', 'graphic': {'kind': 'video', 'song': 'Pind Diyan Gallan', 'channel': 'Guri Official', 'ago': 'Campaign · Day 2', 'from': 312, 'to': 18000, 'badge': 'DAY 2', 'countLine': 1},
             'lines': [
                 ('lucky', 'Oye! Guri da gaana taan *har phone* te chal riha!', 'ओए! गुरी दा गाना तां हर फ़ोन ते चल रेहा!'),
                 ('narrator', 'Day 2… *18,000* views!', 'डे टू, अठारह हज़ार व्यूज़!'),
             ]},
            {'mood': 'warm', 'graphic': {'kind': 'ad', 'song': 'Pind Diyan Gallan · Guri', 'cast': ['simran', 'bunty']},
             'lines': [
                 ('simran', 'Eh taan apne pind wala *Guri* aa!', 'एह तां अपणे पिंड वाला गुरी आ!'),
                 ('bunty', 'Main *skip* karan lagga si…', 'मैं स्किप करन लग्गा सी।'),
                 ('bunty', 'par gaana ainna *vadhiya*, poora sun leya!', 'पर गाना ऐन्ना वधिया, पूरा सुण लेया!'),
             ]},
            {'mood': 'hope', 'graphic': {'kind': 'video', 'song': 'Pind Diyan Gallan', 'channel': 'Guri Official', 'ago': 'Campaign · Day 5', 'from': 18000, 'to': 74000, 'badge': 'DAY 5', 'countLine': 2, 'who': 'sarpanch'},
             'lines': [
                 ('sarpanch', 'Kal *Ludhiane* gaya si…', 'कल लुधियाणे गया सी।'),
                 ('sarpanch', 'dhaabe te vi eho gaana chal riha si!', 'ढाबे ते वी एहो गाना चल रेहा सी!'),
                 ('narrator', 'Day 5… *74,000* views!', 'डे फ़ाइव, चौहत्तर हज़ार व्यूज़!'),
             ]},
            {'mood': 'tense', 'graphic': {'kind': 'comments', 'bad': {'user': 'rival_singer_007', 'text': 'Fake views aa, khareede hoye 😂'}, 'good': [
                {'user': 'harman_ludhiana', 'text': 'Veere awaaz ch jaan aa 🔥'},
                {'user': 'jot_bathinda', 'text': 'Repeat te chal riha ❤️'},
                {'user': 'preet_amritsar', 'text': 'Next gaana kad? 🙌'},
            ], 'goodLine': 3},
             'lines': [
                 ('narrator', 'Par fir ik *comment* aaya…', 'पर फिर इक कमेंट आया।'),
                 ('guri', 'Je *Bapu ji* ne eh padh leya taan?', 'जे बापू जी ने एह पढ़ लेया तां?'),
                 ('jassa', 'Fikar na kar! Google Ads de views *asli lokan* de hunde ne.', 'फ़िकर ना कर! गूगल ऐड्स दे व्यूज़ असली लोकां दे हुंदे ने।'),
                 ('jassa', 'Comments padh, sab *Punjab* ton ne!', 'कमेंट्स पढ़, सब पंजाब तों ने!'),
             ]},
            {'mood': 'night', 'graphic': {'kind': 'call', 'who': 'Unknown Number', 'where': 'Chandigarh', 'next': 3, 'cliffLine': 3},
             'lines': [
                 ('narrator', 'Raat de *11 vaje*… phone vajjeya.', 'रात दे ग्यारह वजे, फ़ोन वज्जेया।'),
                 ('caller', 'Hello, Guri? Asi tuhada gaana *suneya*…', 'हैलो, गुरी? असीं तुहाडा गाना सुणेया।'),
                 ('caller', 'kal *Chandigarh* aa sakde ho?', 'कल चंडीगढ़ आ सकदे हो?'),
                 ('narrator', 'Eh call kisdi si? Dekho *Part 3*!', 'एह कॉल किसदी सी? देखो पार्ट थ्री!'),
             ]},
            {'mood': 'promo', 'graphic': {**PROMO, 'compact': True},
             'lines': [
                 ('narrator', 'Tuhada gaana vi *viral* karna?', 'तुहाडा गाना वी वायरल करना?'),
                 ('narrator', 'Message karo: *6239389580*', 'मैसेज करो: ' + PHONE_SAY),
             ]},
        ],
    },
    # ───────────────────────── PART 3 ─────────────────────────
    {
        'id': 'story-3',
        'part': 3,
        'title': 'Sapna Sach Hoya',
        'music': 'joy',
        'scenes': [
            {'mood': 'warm', 'graphic': {'kind': 'hook', 'icon': '🚗', 'kicker': 'FINAL PART · CHANDIGARH', 'big': 'Bapu ji vi\n*naal* aaye'},
             'lines': [
                 ('narrator', 'Chandigarh di sadak te…', 'चंडीगढ़ दी सड़क ते,'),
                 ('narrator', '*Bapu ji* vi naal aaye.', 'बापू जी वी नाल आए।'),
             ]},
            {'mood': 'hope', 'graphic': {'kind': 'analytics', 'total': '1,00,000+', 'cities': [['Ludhiana', 92], ['Amritsar', 78], ['Bathinda', 64], ['Jalandhar', 55], ['Patiala', 47]], 'deal': '3 gaaneyan di deal 🤝', 'dealLine': 3},
             'lines': [
                 ('producer', 'Guri, tuhade *1 lakh* views vich', 'गुरी, तुहाडे इक लख व्यूज़ विच'),
                 ('producer', 'zyada lok *Punjab* ton ne.', 'ज़्यादा लोक पंजाब तों ने।'),
                 ('producer', 'Lokan ne *poora gaana* suneya.', 'लोकां ने पूरा गाना सुणेया।'),
                 ('producer', 'Asi tuhade naal *3 gaane* karne aa!', 'असीं तुहाडे नाल तिन्न गाणे करने आ!'),
             ]},
            {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Studio de bahar', 'cast': ['bapu', 'guri'], 'stamp': 'CANADA ✕'},
             'lines': [
                 ('bapu', 'Puttar… *Canada* nahi.', 'पुत्तर, कनेडा नहीं।'),
                 ('bapu', 'Hun tu *Punjab* da naam roshan karega.', 'हुण तू पंजाब दा नाम रोशन करेगा।'),
             ]},
            {'mood': 'joy', 'graphic': {'kind': 'crowd', 'place': '📍 Pind Kotli Kalan · dhol vajje!', 'cast': ['bebe', 'sarpanch', 'guri', 'jassa', 'lucky', 'simran', 'bunty']},
             'lines': [
                 ('narrator', 'Pind ch *dhol* vajje!', 'पिंड च ढोल वज्जे!'),
                 ('lucky', 'Hun pind de saare creators *Social Partner Digital* naal!', 'हुण पिंड दे सारे क्रिएटर्स सोशल पार्टनर डिजिटल नाल!'),
                 ('bunty', '₹4000 ch *1 lakh views*, hor ki chahida!', 'चार हज़ार च इक लख व्यूज़, होर की चाहीदा!'),
             ]},
            {'mood': 'night', 'graphic': {'kind': 'dialog', 'place': '📍 Guri · camera vall', 'cast': ['guri']},
             'lines': [
                 ('guri', 'Talent sab de kol hunda…', 'टैलेंट सब दे कोल हुंदा।'),
                 ('guri', 'bas *sahi lokan* tak pahunchana painda.', 'बस सही लोकां तक पहुंचाणा पैंदा।'),
             ]},
            {'mood': 'promo', 'graphic': {**PROMO, 'end': True},
             'lines': [
                 ('narrator', 'Singers, creators, vloggers, *sab layi*.', 'सिंगर्स, क्रिएटर्स, व्लॉगर्स, सब लई।'),
                 ('narrator', '*Social Partner Digital*', 'सोशल पार्टनर डिजिटल।'),
                 ('narrator', '*1 lakh views* sirf ₹4000 vich.', 'इक लख व्यूज़, सिर्फ़ चार हज़ार रुपये विच।'),
                 ('narrator', 'Hune message karo: *6239389580*', 'हुणे मैसेज करो: ' + PHONE_SAY),
             ]},
        ],
    },
]
