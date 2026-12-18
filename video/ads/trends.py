"""Trending-topic reels for Social Partner Digital (researched 18 Dec 2026).

Same format as ads.py. Claims that only secondary sources report say "रिपोर्ट्स के मुताबिक".
Sources:
- YouTube music / AI payout rule (4 Dec 2026): https://air.io/en/trending/youtube-algorithm-in-2026-month-by-month-changes-that-affect-your-views
- Instagram for TV in India (27 Nov 2026): https://www.businesstoday.in/technology/news/story/instagram-wants-your-tv-screen-next-reels-are-coming-to-india-on-apple-tv-fire-tv-and-more-572094-2026-12-09
- Google Ads Video views campaigns (TrueView upgrade, in-stream + in-feed + Shorts): https://www.chartlex.com/blog/marketing/youtube-trueview-ads-music-promotion
- YouTube 2026 recap: https://www.peggyktc.com/2026/12/creator-weekly-youtube-2026-recap.html
"""
from ads import CITIES, CTA, PRICE, TYPES

PRICE_LINES = [
    ('*Social Partner Digital* के साथ,', 'सोशल पार्टनर डिजिटल के साथ,'),
    ('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।'),
    ('Google Ads से, *असली* लोगों तक।', 'गूगल ऐड्स से, असली लोगों तक।'),
]

TRENDS = [
    # 1 ─────────────────────────────────────────────────────────────
    {
        'id': 'trend-human-music',
        'title': 'YouTube AI music rule',
        'sections': [
            {'label': 'नया rule', 'graphic': {'kind': 'news', 'source': 'YouTube Music', 'date': '4 Dec 2026', 'headline': 'AI से बने गानों पे\n*नया rule*', 'sub': 'रिपोर्ट्स के मुताबिक', 'stamp': '🔥 TRENDING', 'stampLine': 1},
             'lines': [
                 ('YouTube पे *AI गानों* का नया rule!', 'यूट्यूब पे एआई गानों का नया रूल!'),
                 ('रिपोर्ट्स के मुताबिक, _4 दिसंबर_ से लागू।', 'रिपोर्ट्स के मुताबिक, चार दिसंबर से लागू।'),
             ]},
            {'label': 'क्या बदला', 'graphic': {'kind': 'compare',
                                              'left': {'label': 'पूरे AI गाने', 'items': ['Premium payout नहीं', 'Recommendation कम', 'Ads से कमाई चालू'], 'ok': False},
                                              'right': {'label': 'असली आवाज़', 'items': ['Premium payout', 'Recommendation में आगे', 'असली fans'], 'ok': True}},
             'lines': [
                 ('पूरी तरह *AI* से बने गाने,', 'पूरी तरह एआई से बने गाने,'),
                 ('Premium की कमाई से _बाहर_।', 'प्रीमियम की कमाई से बाहर।'),
                 ('और *असली आवाज़* वाले गाने, recommendation में आगे।', 'और असली आवाज़ वाले गाने, रिकमेंडेशन में आगे।'),
             ]},
            {'label': 'मौका', 'graphic': {'kind': 'think', 'icon': '🎤', 'text': 'असली singer का *मौका*'},
             'lines': [
                 ('यानी असली singers के लिए _बड़ा मौका_।', 'यानी असली सिंगर्स के लिए बड़ा मौका।'),
                 ('पर गाना लोगों तक *पहुँचे* तो सही।', 'पर गाना लोगों तक पहुँचे तो सही।'),
             ]},
            {'label': 'हल', 'graphic': PRICE, 'lines': PRICE_LINES},
            {'label': 'Punjab targeting', 'graphic': {'kind': 'map', 'title': 'Target location', 'region': 'Punjab', 'cities': CITIES},
             'lines': [
                 ('Ad दिखेगा _पंजाब_ के लोगों को,', 'ऐड दिखेगा पंजाब के लोगों को,'),
                 ('लुधियाना से *बठिंडा* तक।', 'लुधियाना से बठिंडा तक।'),
             ]},
            CTA,
        ],
    },
    # 2 ─────────────────────────────────────────────────────────────
    {
        'id': 'trend-ig-tv',
        'title': 'Instagram for TV India',
        'sections': [
            {'label': 'नया launch', 'graphic': {'kind': 'tv', 'app': 'Instagram for TV', 'sub': ['Apple TV', 'Fire TV', 'Google TV'], 'badge': '🇮🇳 India launch', 'badgeLine': 1},
             'lines': [
                 ('अब Instagram *reels* दिखेंगी TV पे!', 'अब इंस्टाग्राम रील्स दिखेंगी टीवी पे!'),
                 ('_Instagram for TV_, India में launch।', 'इंस्टाग्राम फ़ॉर टीवी, इंडिया में लॉन्च।'),
             ]},
            {'label': 'मतलब', 'graphic': {'kind': 'tips', 'items': [
                {'icon': '📺', 'title': 'बड़ी screen', 'sub': 'Living room में reels'},
                {'icon': '👨‍👩‍👧', 'title': 'पूरा परिवार साथ', 'sub': 'एक साथ कई लोग देखेंगे'},
                {'icon': '🎵', 'title': 'गाने का ज़्यादा असर', 'sub': 'Music video चमकेगी'},
            ]},
             'lines': [
                 ('बड़ी *screen*,', 'बड़ी स्क्रीन,'),
                 ('पूरा _परिवार_ साथ,', 'पूरा परिवार साथ,'),
                 ('यानी गाने का असर *और ज़्यादा*।', 'यानी गाने का असर और ज़्यादा।'),
             ]},
            {'label': 'पर', 'graphic': {'kind': 'yt', 'title': 'मेरा नया गाना (Official Video)', 'views': '312', 'subs': '1.2K', 'warn': 'Reach ही नहीं', 'warnLine': 1},
             'lines': [
                 ('पर अगर गाने पे *views* ही नहीं,', 'पर अगर गाने पे व्यूज़ ही नहीं,'),
                 ('तो TV पे भी _कौन_ देखेगा?', 'तो टीवी पे भी कौन देखेगा?'),
             ]},
            {'label': 'हल', 'graphic': PRICE, 'lines': PRICE_LINES},
            TYPES,
            CTA,
        ],
    },
    # 3 ─────────────────────────────────────────────────────────────
    {
        'id': 'trend-gads-2026',
        'title': 'Google Ads video views 2026',
        'sections': [
            {'label': 'बदलाव', 'graphic': {'kind': 'news', 'source': 'Google Ads', 'date': '2026', 'headline': 'YouTube ads में\n*बड़ा बदलाव*', 'sub': 'TrueView → Video views', 'stamp': '⚡ UPDATE', 'stampLine': 1},
             'lines': [
                 ('Google Ads में YouTube के लिए *बड़ा बदलाव*।', 'गूगल ऐड्स में यूट्यूब के लिए बड़ा बदलाव।'),
                 ('पुराने TrueView campaign, अब _Video views_ में।', 'पुराने ट्रूव्यू कैंपेन, अब वीडियो व्यूज़ में।'),
             ]},
            {'label': 'नया campaign', 'graphic': {'kind': 'tips', 'items': [
                {'icon': '⏭️', 'title': 'Skip ads', 'sub': 'Videos से पहले (in-stream)'},
                {'icon': '📱', 'title': 'Home feed ads', 'sub': 'Search और home feed में'},
                {'icon': '⚡', 'title': 'Shorts ads', 'sub': 'Shorts के बीच'},
            ], 'badge': 'सही setting = सस्ते views', 'badgeLine': 3},
             'lines': [
                 ('एक ही campaign में *skip ads*,', 'एक ही कैंपेन में स्किप ऐड्स,'),
                 ('*feed* वाले ads,', 'फ़ीड वाले ऐड्स,'),
                 ('और *Shorts*।', 'और शॉर्ट्स।'),
                 ('सही _setting_ हो, तो views सस्ते।', 'सही सेटिंग हो, तो व्यूज़ सस्ते।'),
             ]},
            {'label': 'मुश्किल', 'graphic': {'kind': 'think', 'icon': '😵', 'text': 'Setting *कौन* करेगा?'},
             'lines': [
                 ('पर targeting, bidding, budget…', 'पर टारगेटिंग, बिडिंग, बजट,'),
                 ('गलत setting, तो _पैसे बर्बाद_।', 'गलत सेटिंग, तो पैसे बर्बाद।'),
             ]},
            {'label': 'आसान', 'graphic': {'kind': 'checklist', 'title': 'Campaign setup', 'tag': 'आपका काम: सिर्फ़ 2 step', 'items': ['गाने का link भेजो', 'Target चुनो', 'Campaign live', 'Views आने शुरू'], 'button': 'बाकी सब हम करेंगे'},
             'lines': [
                 ('आप बस गाने का *link* भेजो,', 'आप बस गाने का लिंक भेजो,'),
                 ('अपना *target* चुनो,', 'अपना टारगेट चुनो,'),
                 ('बाकी _campaign_ हम चलाएँगे।', 'बाकी कैंपेन हम चलाएँगे।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE,
             'lines': [
                 ('*Social Partner Digital* के साथ,', 'सोशल पार्टनर डिजिटल के साथ,'),
                 ('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।'),
                 ('Punjab और *state* targeting के साथ।', 'पंजाब और स्टेट टारगेटिंग के साथ।'),
             ]},
            CTA,
        ],
    },
    # 4 ─────────────────────────────────────────────────────────────
    {
        'id': 'trend-2027-plan',
        'title': '2026 recap to 2027 plan',
        'sections': [
            {'label': '2026 Recap', 'graphic': {'kind': 'calendar', 'month': 'DEC', 'day': '31', 'year': '2026', 'badge': 'साल खत्म', 'badgeLine': 1},
             'lines': [
                 ('2026 का YouTube *recap* आ गया।', 'दो हज़ार छब्बीस का यूट्यूब रीकैप आ गया।'),
                 ('आपके गाने के कितने _views_ आए?', 'आपके गाने के कितने व्यूज़ आए?'),
             ]},
            {'label': 'सच', 'graphic': {'kind': 'yt', 'title': 'मेरा नया गाना (Official Video)', 'views': '312', 'subs': '1.2K', 'warn': 'Recap में बस इतना?', 'warnLine': 0},
             'lines': [
                 ('सिर्फ़ *312*?', 'सिर्फ़ तीन सौ बारह?'),
                 ('तो 2027 में _plan_ बदलो।', 'तो दो हज़ार सत्ताईस में प्लान बदलो।'),
             ]},
            {'label': '2027 plan', 'graphic': {'kind': 'tips', 'items': [
                {'icon': '🎵', 'title': 'गाना release', 'sub': 'Official video YouTube पे'},
                {'icon': '🎯', 'title': 'Punjab targeting', 'sub': 'सही लोगों तक'},
                {'icon': '🚀', 'title': '1 लाख views', 'sub': 'Google Ads campaign से'},
            ], 'badge': 'Google Ads · असली viewers', 'badgeLine': 3},
             'lines': [
                 ('पहले, गाना *release* करो,', 'पहले, गाना रिलीज़ करो,'),
                 ('फिर *Punjab* targeting,', 'फिर पंजाब टारगेटिंग,'),
                 ('और _1 लाख views_ का target।', 'और एक लाख व्यूज़ का टारगेट।'),
                 ('सब Google Ads से, *असली* लोगों तक।', 'सब गूगल ऐड्स से, असली लोगों तक।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE,
             'lines': [
                 ('*Social Partner Digital* के साथ,', 'सोशल पार्टनर डिजिटल के साथ,'),
                 ('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।'),
                 ('यानी एक view, लगभग *चार पैसे* का।', 'यानी एक व्यू, लगभग चार पैसे का।'),
             ]},
            {'label': 'सबके लिए', 'graphic': {'kind': 'who', 'items': [['🎤', 'Singers'], ['🎵', 'Music labels'], ['📹', 'Vloggers'], ['⭐', 'Creators']]},
             'lines': [
                 ('*Singers*, music labels,', 'सिंगर्स, म्यूज़िक लेबल्स,'),
                 ('vloggers, *creators*,', 'व्लॉगर्स, क्रिएटर्स,'),
                 ('_सबके लिए_।', 'सबके लिए।'),
             ]},
            {**CTA, 'graphic': {**CTA['graphic'], 'top': '🎆 2027 का पहला गाना, धमाके से'}},
        ],
    },
]
