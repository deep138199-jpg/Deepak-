"""Explainer ads for Social Partner Digital, in the light 'step timeline' style.

Each reel: sections with a step label, a graphic and lines of (caption, spoken).
Caption markup: *x* = red accent (Latin words get the italic serif), _x_ = red with a hand-drawn underline.
Claims kept to what the service offers: Google Ads (paid) views, 1 lakh views for ₹4000, Punjab/state targeting.
"""

PHONE = '62393 89580'
PHONE_SAY = 'छह, दो, तीन, नौ, तीन... आठ, नौ, पाँच, आठ, ज़ीरो।'

CTA = {'label': 'WhatsApp', 'graphic': {'kind': 'cta', 'phone': PHONE, 'top': '⏰ आज ही campaign शुरू करो', 'numberLine': 1, 'brandLine': 2},
       'lines': [
           ('अभी *WhatsApp* करो:', 'अभी व्हाट्सऐप करो:'),
           ('_62393 89580_', PHONE_SAY, {'ls': 1.0}),
           ('_Social Partner Digital_, आपके गाने का *growth partner*।', 'सोशल पार्टनर डिजिटल, आपके गाने का ग्रोथ पार्टनर।'),
       ]}

TYPES = {'label': '3 तरीके', 'graphic': {'kind': 'tips', 'items': [
    {'icon': '📍', 'title': 'Punjab Display', 'sub': 'सिर्फ़ पंजाब के लोगों को'},
    {'icon': '🗺️', 'title': 'State Display', 'sub': 'आपकी चुनी हुई state में'},
    {'icon': '⏭️', 'title': 'Skip Ads', 'sub': 'YouTube videos से पहले'},
], 'badge': 'Google Ads · YouTube policy के अंदर', 'badgeLine': 3},
    'lines': [
        ('पहला, *Punjab display*,', 'पहला, पंजाब डिस्प्ले,'),
        ('दूसरा, *state display*,', 'दूसरा, स्टेट डिस्प्ले,'),
        ('और तीसरा, *skip ads*।', 'और तीसरा, स्किप ऐड्स।'),
        ('सब कुछ YouTube की _policy_ के अंदर।', 'सब कुछ यूट्यूब की पॉलिसी के अंदर।'),
    ]}

PRICE = {'kind': 'price', 'big': '1,00,000', 'unit': 'views', 'price': '₹4000', 'sub': 'यानी 1 view ≈ 4 पैसे', 'tag': 'Google Ads'}

CITIES = ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Moga', 'Sangrur']

ADS = [
    # 1 ─────────────────────────────────────────────────────────────
    {
        'id': 'ad-song-views',
        'title': 'Gaane pe views nahi aa rahe',
        'sections': [
            {'label': 'नया गाना', 'graphic': {'kind': 'yt', 'title': 'मेरा नया गाना (Official Video)', 'views': '312', 'subs': '1.2K', 'warn': 'Views नहीं आ रहे', 'warnLine': 1},
             'lines': [
                 ('नया गाना डाला… पर *views* नहीं आए?', 'नया गाना डाला, पर व्यूज़ नहीं आए?'),
                 ('एक महीना, सिर्फ़ _312 views_।', 'एक महीना, सिर्फ़ तीन सौ बारह व्यूज़।'),
             ]},
            {'label': 'असली वजह', 'graphic': {'kind': 'think', 'icon': '🤔', 'text': 'गलती *कहाँ* है?'},
             'lines': [
                 ('गलती गाने में _नहीं_ है।', 'गलती गाने में नहीं है।'),
                 ('गाना सही *लोगों* तक पहुँचा ही नहीं।', 'गाना सही लोगों तक पहुँचा ही नहीं।'),
             ]},
            {'label': 'हल', 'graphic': PRICE,
             'lines': [
                 ('*Social Partner Digital* के साथ,', 'सोशल पार्टनर डिजिटल के साथ,'),
                 ('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।'),
                 ('*Google Ads* से, असली लोगों तक।', 'गूगल ऐड्स से, असली लोगों तक।'),
             ]},
            {'label': 'Punjab targeting', 'graphic': {'kind': 'map', 'title': 'Target location', 'region': 'Punjab', 'cities': CITIES},
             'lines': [
                 ('आपका गाना *पंजाबी* है?', 'आपका गाना पंजाबी है?'),
                 ('तो ad दिखेगा _पंजाब_ के लोगों को,', 'तो ऐड दिखेगा पंजाब के लोगों को,'),
                 ('लुधियाना से *बठिंडा* तक।', 'लुधियाना से बठिंडा तक।'),
             ]},
            TYPES,
            {'label': 'आसान', 'graphic': {'kind': 'checklist', 'title': 'Campaign setup', 'tag': 'आपका काम: सिर्फ़ 2 step', 'items': ['गाने का link भेजो', 'Target चुनो', 'Campaign live', 'Views आने शुरू'], 'button': 'बाकी सब हम करेंगे'},
             'lines': [
                 ('आप बस गाने का *link* भेजो,', 'आप बस गाने का लिंक भेजो,'),
                 ('अपना *target* चुनो,', 'अपना टारगेट चुनो,'),
                 ('बाकी _campaign_ हम चलाएँगे।', 'बाकी कैंपेन हम चलाएँगे।'),
             ]},
            CTA,
        ],
    },
    # 2 ─────────────────────────────────────────────────────────────
    {
        'id': 'ad-fake-vs-real',
        'title': 'Fake views vs asli views',
        'sections': [
            {'label': 'खतरा', 'graphic': {'kind': 'alert', 'icon': '⚠️', 'title': 'Fake views', 'text': 'YouTube हटा सकता है', 'line': 1},
             'lines': [
                 ('सस्ते में *fake views* खरीदे?', 'सस्ते में फ़ेक व्यूज़ खरीदे?'),
                 ('YouTube उन्हें _हटा_ सकता है।', 'यूट्यूब उन्हें हटा सकता है।'),
             ]},
            {'label': 'फ़र्क', 'graphic': {'kind': 'compare',
                                          'left': {'label': 'Fake views', 'items': ['Bots / farms', 'Policy के खिलाफ़', 'कोई fan नहीं'], 'ok': False},
                                          'right': {'label': 'Google Ads views', 'items': ['असली लोग', 'Policy के अंदर', 'नए fans'], 'ok': True}},
             'lines': [
                 ('Fake views में *bots* होते हैं।', 'फ़ेक व्यूज़ में बॉट्स होते हैं।'),
                 ('Google Ads में _असली लोग_ गाना देखते हैं,', 'गूगल ऐड्स में असली लोग गाना देखते हैं,'),
                 ('और बनते हैं आपके *fans*।', 'और बनते हैं आपके फ़ैन्स।'),
             ]},
            {'label': 'कैसे', 'graphic': {'kind': 'ad', 'title': 'मेरा नया गाना', 'skipLine': 1},
             'lines': [
                 ('आपका गाना YouTube पे *ad* बनकर चलता है।', 'आपका गाना यूट्यूब पे ऐड बनकर चलता है।'),
                 ('जिसे पसंद आया, वो _पूरा_ सुनता है।', 'जिसे पसंद आया, वो पूरा सुनता है।'),
             ]},
            {'label': 'Punjab targeting', 'graphic': {'kind': 'map', 'title': 'Target location', 'region': 'Punjab', 'cities': CITIES},
             'lines': [
                 ('और ad दिखता है _पंजाब_ के लोगों को,', 'और ऐड दिखता है पंजाब के लोगों को,'),
                 ('जहाँ आपके असली *fans* हैं।', 'जहाँ आपके असली फ़ैन्स हैं।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE,
             'lines': [
                 ('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।'),
                 ('यानी एक view, लगभग *चार पैसे* का।', 'यानी एक व्यू, लगभग चार पैसे का।'),
             ]},
            CTA,
        ],
    },
    # 3 ─────────────────────────────────────────────────────────────
    {
        'id': 'ad-budget',
        'title': '4000 ka hisaab',
        'sections': [
            {'label': 'हिसाब', 'graphic': {'kind': 'bill', 'title': 'गाने का खर्चा · example', 'rows': [['Recording', '₹15,000'], ['Video shoot', '₹25,000'], ['Promotion', '₹0']], 'badLine': 1},
             'lines': [
                 ('गाने पे *40 हज़ार* लगा दिए,', 'गाने पे चालीस हज़ार लगा दिए,'),
                 ('और _promotion_ पे… *zero*?', 'और प्रमोशन पे, ज़ीरो?'),
             ]},
            {'label': 'नतीजा', 'graphic': {'kind': 'yt', 'title': 'मेरा नया गाना (Official Video)', 'views': '312', 'subs': '1.2K', 'warn': 'मेहनत बर्बाद', 'warnLine': 1},
             'lines': [
                 ('नतीजा? सिर्फ़ _312 views_।', 'नतीजा? सिर्फ़ तीन सौ बारह व्यूज़।'),
                 ('सारी मेहनत *बर्बाद*।', 'सारी मेहनत बर्बाद।'),
             ]},
            {'label': 'हल', 'graphic': PRICE,
             'lines': [
                 ('सिर्फ़ _₹4000_ और जोड़ो,', 'सिर्फ़ चार हज़ार रुपये और जोड़ो,'),
                 ('और पाओ *1 लाख views*।', 'और पाओ एक लाख व्यूज़।'),
             ]},
            {'label': 'फ़र्क', 'graphic': {'kind': 'progress', 'from': '312', 'to': '1,00,000', 'left': 'अभी', 'right': 'Campaign के बाद', 'line': 0},
             'lines': [
                 ('312 से सीधा *1 लाख* तक,', 'तीन सौ बारह से सीधा एक लाख तक,'),
                 ('Google Ads से, _असली_ लोगों तक।', 'गूगल ऐड्स से, असली लोगों तक।'),
             ]},
            TYPES,
            {'label': 'सबके लिए', 'graphic': {'kind': 'who', 'items': [['🎤', 'Singers'], ['🎵', 'Music labels'], ['📹', 'Vloggers'], ['⭐', 'Creators']]},
             'lines': [
                 ('*Singers*, music labels,', 'सिंगर्स, म्यूज़िक लेबल्स,'),
                 ('vloggers, *creators*,', 'व्लॉगर्स, क्रिएटर्स,'),
                 ('_सबके लिए_।', 'सबके लिए।'),
             ]},
            CTA,
        ],
    },
]
