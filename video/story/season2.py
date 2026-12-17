"""'Pind Da Gaayak' Season 2: 'Noor Di Awaaz' (3 parts) promoting Social Partner Digital.

Same format as story.py: scenes with a graphic and lines of (speaker, caption, spoken).
Each speaker has its own Piper voice; pitch changes are kept small (<= 5%) so the voice stays clear.
"""

PHONE = '6239389580'
PHONE_SAY = 'छह दो तीन नौ, तीन आठ नौ, पाँच आठ शून्य'

# voice: piper model, ls: length scale (speed, higher = slower), pitch: small shift to tell characters apart
SPEAKERS = {
    'narrator': {'name': '', 'voice': 'rohan', 'ls': 1.0, 'pitch': 1.0, 'color': '#FFB020', 'face': ''},
    'noor': {'name': 'Noor', 'role': 'Guri di nikki bhain', 'voice': 'priyamvada', 'ls': 1.15, 'pitch': 1.0, 'color': '#F472B6', 'face': '👧🏽'},
    'guri': {'name': 'Guri', 'role': 'Pind da gaayak', 'voice': 'rohan', 'ls': 1.0, 'pitch': 1.04, 'color': '#FFB020', 'face': '👳🏽‍♂️'},
    'bapu': {'name': 'Bapu ji', 'role': 'Noor de Bapu', 'voice': 'pratham', 'ls': 1.05, 'pitch': 0.95, 'color': '#F87171', 'face': '👴🏽'},
    'bebe': {'name': 'Bebe', 'role': 'Noor di Bebe', 'voice': 'priyamvada', 'ls': 1.25, 'pitch': 0.95, 'color': '#C084FC', 'face': '👵🏽'},
    'jassa': {'name': 'Jassa', 'role': 'Editor · yaar', 'voice': 'pratham', 'ls': 1.0, 'pitch': 1.04, 'color': '#38BDF8', 'face': '🧑🏽‍💻'},
    'simran': {'name': 'Simran', 'role': 'Makeup vlogger', 'voice': 'priyamvada', 'ls': 1.1, 'pitch': 1.04, 'color': '#FB7185', 'face': '👩🏽'},
    'pinky': {'name': 'Pinky · Canada', 'role': 'Bapu ji di bhanji', 'voice': 'priyamvada', 'ls': 1.1, 'pitch': 1.02, 'color': '#22D3EE', 'face': '👩🏽‍🦱'},
    'aunty': {'name': 'Gill Aunty', 'role': 'Rishte wale', 'voice': 'priyamvada', 'ls': 1.15, 'pitch': 0.97, 'color': '#A78BFA', 'face': '👩🏽‍🦳'},
    'arjun': {'name': 'Arjun', 'role': 'Rishte wala munda', 'voice': 'pratham', 'ls': 1.0, 'pitch': 1.0, 'color': '#4ADE80', 'face': '🧑🏽'},
}

PROMO = {
    'kind': 'promo',
    'name': 'Social Partner Digital',
    'big': '1 Lakh Views',
    'price': '₹4000',
    'points': ['Google Ads views · saste rate', 'Punjab display · State display', 'Skip ads · Punjab targeting', 'Singers · Creators · Vloggers'],
    'phone': PHONE,
}

PROMO_LINES = [
    ('narrator', '*Social Partner Digital* naal', 'सोशल पार्टनर डिजिटल नाल,'),
    ('narrator', 'Google Ads views, bahut *saste rate* te.', 'गूगल ऐड्स व्यूज़, बहुत सस्ते रेट ते।'),
    ('narrator', '*1 lakh views* sirf ₹4000 vich.', 'इक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये विच।'),
    ('narrator', 'Hune message karo: *6239389580*', 'हुणे मैसेज करो: ' + PHONE_SAY),
]

SEASON = {
    'season': 2,
    'name': 'Noor Di Awaaz',
    'parts': [
        # ───────────────────────── PART 1 ─────────────────────────
        {
            'id': 's2-1',
            'part': 1,
            'title': 'Chori Chori Gaana',
            'music': 'sad',
            'scenes': [
                {'mood': 'tense', 'graphic': {'kind': 'hook', 'icon': '🎙️', 'kicker': 'SEASON 2 · NOOR DI AWAAZ', 'big': 'Ik awaaz…\njo *chhupi* si'},
                 'lines': [
                     ('bapu', 'Kudiyan *stage* te nahi gaundiyan!', 'कुड़ियां स्टेज ते नहीं गाउंदियां!'),
                     ('narrator', 'Par Noor di awaaz… *rukki* nahi.', 'पर नूर दी आवाज़, रुकी नहीं।'),
                 ]},
                {'mood': 'night', 'graphic': {'kind': 'record', 'place': '📍 Motor wala kotha · raat 12 vaje', 'title': 'Noor · voice memo'},
                 'lines': [
                     ('narrator', 'Har raat, *motor wale* kamre ch…', 'हर रात, मोटर वाले कमरे च,'),
                     ('narrator', 'Noor *chori chori* gaundi si.', 'नूर चोरी चोरी गाउंदी सी।'),
                     ('noor', 'Bas ik vaar… *poora Punjab* sune.', 'बस इक वार, पूरा पंजाब सुणे।'),
                 ]},
                {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Guri Chandigarh ton parteya', 'cast': ['guri', 'noor']},
                 'lines': [
                     ('guri', 'Noor! Eh *tu* gaa rahi si?', 'नूर! एह तू गा रही सी?'),
                     ('guri', 'Teri awaaz taan *mere ton vi* vadhiya aa!', 'तेरी आवाज़ तां मेरे तों वी वधिया आ!'),
                     ('noor', 'Veere, *Bapu ji* nu pata lagga taan…', 'वीरे, बापू जी नूं पता लग्गा तां?'),
                 ]},
                {'mood': 'hope', 'graphic': {'kind': 'dialog', 'place': '📍 Guri da plan', 'cast': ['guri', 'noor'], 'badge': 'PIND DI AWAAZ 🎙️', 'badgeLine': 3},
                 'lines': [
                     ('guri', 'Jive *mera gaana* chaleya, ohi tarika!', 'जिवें मेरा गाना चलेया, ओही तरीका!'),
                     ('noor', 'Par mera *chehra*?', 'पर मेरा चेहरा?'),
                     ('guri', 'Chehra nahi, sirf *awaaz* jaayegi.', 'चेहरा नहीं, सिर्फ़ आवाज़ जाएगी।'),
                     ('guri', 'Naam rakhange: *Pind Di Awaaz*!', 'नाम रखांगे, पिंड दी आवाज़!'),
                 ]},
                {'mood': 'promo', 'graphic': PROMO, 'lines': PROMO_LINES},
                {'mood': 'tense', 'graphic': {'kind': 'cliff', 'icon': '💍', 'kicker': 'SUNDAY · RISHTE WALE', 'question': 'Hun *ki* hovega?', 'next': 2, 'crackLine': 1},
                 'lines': [
                     ('bebe', 'Noor, Sunday nu *rishte wale* aa rahe ne.', 'नूर, संडे नूं रिश्ते वाले आ रहे ने।'),
                     ('noor', 'Te mera gaana… *kal* live ho riha!', 'ते मेरा गाना, कल लाइव हो रेहा!'),
                     ('narrator', 'Hun agge ki hoyega?', 'हुण अग्गे की होएगा?'),
                     ('narrator', 'Dekho *Part 2*!', 'देखो पार्ट टू!'),
                 ]},
            ],
        },
        # ───────────────────────── PART 2 ─────────────────────────
        {
            'id': 's2-2',
            'part': 2,
            'title': 'Gaana Chal Pya',
            'music': 'up',
            'scenes': [
                {'mood': 'hope', 'graphic': {'kind': 'video', 'song': 'Rooh Da Geet', 'channel': 'Pind Di Awaaz', 'ago': 'Campaign · Day 3', 'from': 0, 'to': 25000, 'badge': 'DAY 3', 'countLine': 0, 'face': '🎙️'},
                 'lines': [
                     ('narrator', 'Pind Di Awaaz… Day 3, *25,000* views!', 'पिंड दी आवाज़, डे थ्री, पच्ची हज़ार व्यूज़!'),
                     ('simran', 'Eh awaaz kisdi aa? *Har reel* ch chal rahi!', 'एह आवाज़ किसदी आ? हर रील च चल रही!'),
                 ]},
                {'mood': 'warm', 'graphic': {'kind': 'comments', 'good': [
                    {'user': 'kiran_moga', 'text': 'Rooh khush ho gayi 🙏'},
                    {'user': 'aman_patiala', 'text': 'Eh kudi kaun aa? 😍'},
                    {'user': 'baljit_sangrur', 'text': 'Purane gaaneyan di yaad aa gayi ❤️'},
                ], 'goodLine': 0},
                 'lines': [
                     ('narrator', 'Comments ch *ik hi* sawaal…', 'कमेंट्स च इक ही सवाल,'),
                     ('narrator', 'Eh *awaaz* kisdi aa?', 'एह आवाज़ किसदी आ?'),
                     ('noor', 'Kise nu nahi *pata*, eh main aan.', 'किसे नूं नहीं पता, एह मैं आं।'),
                 ]},
                {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Rasoi · savere', 'cast': ['bebe', 'noor']},
                 'lines': [
                     ('bebe', 'Noor… eh *teri* awaaz aa na?', 'नूर, एह तेरी आवाज़ आ ना?'),
                     ('noor', 'Bebe, *kise nu vi* na dasna!', 'बेबे, किसे नूं वी ना दसणा!'),
                     ('bebe', 'Main taan *roz* sundi aan, puttar.', 'मैं तां रोज़ सुणदी आं, पुत्तर।'),
                 ]},
                {'mood': 'hope', 'graphic': {'kind': 'video', 'song': 'Rooh Da Geet', 'channel': 'Pind Di Awaaz', 'ago': 'Campaign · Day 7', 'from': 25000, 'to': 120000, 'badge': 'DAY 7', 'countLine': 0, 'face': '🎙️'},
                 'lines': [
                     ('narrator', 'Day 7… *1.2 lakh* views!', 'डे सेवन, इक लाख बीह हज़ार व्यूज़!'),
                     ('jassa', 'Punjab de *har shehar* ch chal riha!', 'पंजाब दे हर शहर च चल रेहा!'),
                 ]},
                {'mood': 'tense', 'graphic': {'kind': 'chat', 'who': 'Pinky · Canada 🇨🇦', 'msg': 'Mama ji, eh tuhadi Noor di awaaz aa na?? 😳', 'song': 'Rooh Da Geet · Pind Di Awaaz', 'msgLine': 1, 'next': 3, 'cliffLine': 3},
                 'lines': [
                     ('narrator', 'Fir Canada ton *ik message* aaya…', 'फिर कनेडा तों इक मैसेज आया।'),
                     ('pinky', 'Mama ji, eh *tuhadi Noor* di awaaz aa na?', 'मामा जी, एह तुहाडी नूर दी आवाज़ आ ना?'),
                     ('bapu', '*NOOR!* Ethe aa ja!', 'नूर! ऐथे आ जा!'),
                     ('narrator', 'Bapu ji ki karange? Dekho *Part 3*!', 'बापू जी की करणगे? देखो पार्ट थ्री!'),
                 ]},
                {'mood': 'promo', 'graphic': {**PROMO, 'compact': True},
                 'lines': [
                     ('narrator', 'Tuhadi awaaz vi *Punjab* tak pahunche?', 'तुहाडी आवाज़ वी पंजाब तक पहुंचे?'),
                     ('narrator', 'Message karo: *6239389580*', 'मैसेज करो: ' + PHONE_SAY),
                 ]},
            ],
        },
        # ───────────────────────── PART 3 ─────────────────────────
        {
            'id': 's2-3',
            'part': 3,
            'title': 'Punjab Di Awaaz',
            'music': 'joy',
            'scenes': [
                {'mood': 'tense', 'graphic': {'kind': 'dialog', 'place': '📍 Vehra · Sunday savere', 'cast': ['bapu', 'noor']},
                 'lines': [
                     ('bapu', 'Tu *chori* gaa rahi si?', 'तू चोरी गा रही सी?'),
                     ('noor', 'Bapu ji, main bas *gaauna* chahundi aan…', 'बापू जी, मैं बस गाउणा चाहुंदी आं।'),
                 ]},
                {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Baithak · rishte wale aaye', 'cast': ['aunty', 'arjun', 'bapu']},
                 'lines': [
                     ('narrator', 'Ose din… *rishte wale* aa gaye.', 'ओसे दिन, रिश्ते वाले आ गए।'),
                     ('aunty', 'Bhain ji, eh ohi kudi hai na? *Pind Di Awaaz*!', 'भैण जी, एह ओही कुड़ी है ना? पिंड दी आवाज़!'),
                     ('aunty', 'Mera *Arjun* taan roz sunda!', 'मेरा अर्जुन तां रोज़ सुणदा!'),
                     ('arjun', 'Asi chahunde aa, Noor *gaana na chhadde*.', 'असीं चाहुंदे आं, नूर गाणा ना छड्डे।'),
                 ]},
                {'mood': 'warm', 'graphic': {'kind': 'dialog', 'place': '📍 Bapu ji di akhaan nam', 'cast': ['bapu', 'noor'], 'badge': '❤️', 'badgeLine': 1},
                 'lines': [
                     ('bapu', 'Maaf kari, puttar…', 'माफ़ करीं, पुत्तर।'),
                     ('bapu', 'Meri dhee… *Punjab di awaaz* aa.', 'मेरी धी, पंजाब दी आवाज़ आ।'),
                 ]},
                {'mood': 'joy', 'graphic': {'kind': 'stage', 'place': '📍 Pind da mela', 'star': 'noor', 'front': ['bapu', 'bebe', 'guri', 'arjun']},
                 'lines': [
                     ('narrator', 'Te fir… pind de *mele* vich,', 'ते फिर, पिंड दे मेले विच,'),
                     ('narrator', 'Noor stage te, te *Bapu ji* pehli line ch!', 'नूर स्टेज ते, ते बापू जी पहली लाइन च!'),
                     ('noor', 'Eh gaana… *Bapu ji* layi!', 'एह गाणा, बापू जी लई!'),
                 ]},
                {'mood': 'night', 'graphic': {'kind': 'dialog', 'place': '📍 Noor · camera vall', 'cast': ['noor']},
                 'lines': [
                     ('noor', 'Apni awaaz nu *dabbo* na…', 'अपणी आवाज़ नूं दब्बो ना,'),
                     ('noor', 'bas *sahi lokan* tak pahunchao.', 'बस सही लोकां तक पहुंचाओ।'),
                 ]},
                {'mood': 'promo', 'graphic': {**PROMO, 'end': True}, 'lines': PROMO_LINES},
            ],
        },
    ],
}
