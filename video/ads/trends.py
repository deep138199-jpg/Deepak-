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

# ── Batch 2 (researched 18 Dec 2026) ──────────────────────────────
# - Spotify Wrapped 2026 India, 'Bairan' (Haryanvi) at No. 1: https://www.businesstoday.in/trending/entertainment/story/spotify-wrapped-2026-arijit-singh-retains-no-1-spot-bairan-tops-indias-most-streamed-songs-571392-2026-12-04
#   and https://www.campaignindia.in/article/spotify-wrapped-2026-shows-how-regional-rhythms-independent-creators-upended-india-s-streaming-charts/4y9zzq8eshy7d7e0465kg51swv
# - 'Lehanga' ~1.89B views (tracker, 16 Nov 2026): https://trendingpunjabi.com/most-viewed-punjabi-songs-2026
# - Karan Aujla most-streamed Punjabi artist on Spotify India, 3rd year (single source): https://punjabimania.com/post/karan-aujla-emerges-as-most-streamed-punjabi-artist-on-spotify-india-for-third-consecutive-year
MAP_PB_HR = {'kind': 'map', 'title': 'Target location', 'region': 'Punjab · Haryana',
             'cities': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Rohtak', 'Hisar', 'Karnal', 'Panipat']}

TRENDS += [
    {
        'id': 'trend-bairan',
        'title': 'Spotify Wrapped 2026 regional win',
        'sections': [
            {'label': 'Wrapped 2026', 'graphic': {'kind': 'chart', 'title': 'Spotify Wrapped 2026 · India', 'sub': 'सबसे ज़्यादा streamed गाना', 'rows': [['#1', 'Bairan', 'Banjaare · Haryanvi', '🏆']], 'highlight': 0, 'hiLine': 1, 'badge': 'पहली बार Haryanvi #1'},
             'lines': [
                 ('Spotify Wrapped 2026 में *बड़ा उलटफेर*!', 'स्पॉटिफ़ाई रैप्ड दो हज़ार छब्बीस में बड़ा उलटफेर!'),
                 ('India का नंबर 1 गाना, Haryanvi _Bairan_!', 'इंडिया का नंबर वन गाना, हरियाणवी बैरन!'),
             ]},
            {'label': 'मतलब', 'graphic': {'kind': 'think', 'icon': '🌾', 'text': 'Regional गाना *जीत* गया'},
             'lines': [
                 ('पहली बार किसी *Haryanvi* गाने ने Bollywood को पीछे छोड़ा।', 'पहली बार किसी हरियाणवी गाने ने बॉलीवुड को पीछे छोड़ा।'),
                 ('यानी _regional_ और independent artists का ज़माना है।', 'यानी रीजनल और इंडिपेंडेंट आर्टिस्ट्स का ज़माना है।'),
             ]},
            {'label': 'State targeting', 'graphic': MAP_PB_HR,
             'lines': [
                 ('आपका गाना Punjabi हो या *Haryanvi*,', 'आपका गाना पंजाबी हो या हरियाणवी,'),
                 ('*State display* ads से, गाना पहुँचे _उसी state_ के लोगों तक।', 'स्टेट डिस्प्ले ऐड्स से, गाना पहुँचे, उसी स्टेट के लोगों तक।'),
             ]},
            {'label': 'हल', 'graphic': PRICE, 'lines': PRICE_LINES},
            CTA,
        ],
    },
    {
        'id': 'trend-lehanga',
        'title': 'Biggest Punjabi song started at zero',
        'sections': [
            {'label': 'सबसे बड़ा', 'graphic': {'kind': 'chart', 'title': 'सबसे ज़्यादा देखा गया Punjabi गाना', 'sub': 'YouTube · all time · एक tracker के मुताबिक', 'rows': [['#1', 'Lehanga', 'Jass Manak', '189 करोड़+']], 'highlight': 0, 'hiLine': 1, 'badge': '🔥 All time #1'},
             'lines': [
                 ('YouTube का *सबसे बड़ा* Punjabi गाना?', 'यूट्यूब का सबसे बड़ा पंजाबी गाना?'),
                 ('_Lehanga_, करीब 189 करोड़ views!', 'लहंगा, करीब एक सौ नवासी करोड़ व्यूज़!'),
             ]},
            {'label': 'सच', 'graphic': {'kind': 'progress', 'title': '🚀 हर गाने का सफ़र', 'from': '0', 'to': '189 करोड़', 'left': 'Day 1', 'right': 'आज', 'line': 0, 'tags': []},
             'lines': [
                 ('पर हर बड़ा गाना, *zero* से शुरू होता है।', 'पर हर बड़ा गाना, ज़ीरो से शुरू होता है।'),
                 ('पहले _सही लोगों_ तक पहुँचना ज़रूरी है।', 'पहले सही लोगों तक पहुँचना ज़रूरी है।'),
             ]},
            {'label': 'पहला कदम', 'graphic': PRICE, 'lines': PRICE_LINES},
            TYPES,
            CTA,
        ],
    },
    {
        'id': 'trend-lohri',
        'title': 'Lohri and wedding season release',
        'sections': [
            {'label': 'लोहड़ी', 'graphic': {'kind': 'think', 'icon': '🔥', 'text': 'लोहड़ी *2027*'},
             'lines': [
                 ('*लोहड़ी* आने वाली है!', 'लोहड़ी आने वाली है!'),
                 ('और साथ में _शादियों_ का season।', 'और साथ में शादियों का सीज़न।'),
             ]},
            {'label': 'मौका', 'graphic': {'kind': 'tips', 'items': [
                {'icon': '🔥', 'title': 'लोहड़ी के गाने', 'sub': 'हर घर में music'},
                {'icon': '💃', 'title': 'शादी के गाने', 'sub': 'DJ की नई playlist'},
                {'icon': '🎶', 'title': 'नए साल का mood', 'sub': 'लोग नए गाने ढूंढ रहे'},
            ]},
             'lines': [
                 ('हर कोई नए *गाने* सुनना चाहता है,', 'हर कोई, नए गाने सुनना चाहता है,'),
                 ('DJ नई _playlist_ बना रहे हैं,', 'डीजे नई प्लेलिस्ट बना रहे हैं,'),
                 ('यही है गाना release करने का *सही समय*।', 'यही है गाना रिलीज़ करने का सही समय।'),
             ]},
            {'label': 'Plan', 'graphic': {'kind': 'checklist', 'title': 'लोहड़ी plan', 'tag': 'त्योहार से पहले', 'items': ['गाना release करो', 'Link हमें भेजो', 'Punjab targeting', 'Campaign live'], 'button': 'त्योहार से पहले views'},
             'lines': [
                 ('त्योहार से *पहले* गाना release करो,', 'त्योहार से पहले गाना रिलीज़ करो,'),
                 ('हमें *link* भेजो,', 'हमें लिंक भेजो,'),
                 ('और _Punjab_ में campaign live।', 'और पंजाब में कैंपेन लाइव।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE, 'lines': PRICE_LINES},
            {**CTA, 'graphic': {**CTA['graphic'], 'top': '🔥 लोहड़ी से पहले campaign शुरू करो'}},
        ],
    },
    {
        'id': 'trend-aujla',
        'title': 'Karan Aujla third year on top',
        'sections': [
            {'label': 'Spotify India', 'graphic': {'kind': 'chart', 'title': 'Spotify India 2026', 'sub': 'रिपोर्ट्स के मुताबिक', 'rows': [['#1', 'Karan Aujla', 'सबसे ज़्यादा streamed Punjabi artist', '3rd साल']], 'highlight': 0, 'hiLine': 1, 'badge': '👑 लगातार 3 साल'},
             'lines': [
                 ('रिपोर्ट्स के मुताबिक, *Karan Aujla* लगातार तीसरे साल,', 'रिपोर्ट्स के मुताबिक, करण औजला लगातार तीसरे साल,'),
                 ('Spotify India पे सबसे ज़्यादा सुने गए _Punjabi artist_।', 'स्पॉटिफ़ाई इंडिया पे, सबसे ज़्यादा सुने गए पंजाबी आर्टिस्ट।'),
             ]},
            {'label': 'सीख', 'graphic': {'kind': 'tips', 'items': [
                {'icon': '🎵', 'title': 'लगातार गाने', 'sub': 'Audience को याद रहो'},
                {'icon': '🎯', 'title': 'सही audience', 'sub': 'जो आपका genre सुनते हैं'},
                {'icon': '📣', 'title': 'दमदार promotion', 'sub': 'हर release के साथ'},
            ]},
             'lines': [
                 ('सीख? लगातार *गाने*,', 'सीख? लगातार गाने,'),
                 ('सही *लोगों* तक पहुँच,', 'सही लोगों तक पहुँच,'),
                 ('और दमदार _promotion_।', 'और दमदार प्रमोशन।'),
             ]},
            {'label': 'आपकी बारी', 'graphic': {'kind': 'think', 'icon': '🎤', 'text': 'आपकी *बारी*'},
             'lines': [
                 ('बड़े label का *budget* नहीं?', 'बड़े लेबल का बजट नहीं?'),
                 ('कोई बात नहीं, _promotion_ अब सस्ता है।', 'कोई बात नहीं, प्रमोशन अब सस्ता है।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE, 'lines': PRICE_LINES},
            CTA,
        ],
    },
]

# ── Monetization reel (honest version: no bought watch time, no guarantee) ──
TRENDS += [
    {
        'id': 'ad-monetization',
        'title': 'Monetization ka sach: 4000 ghante',
        'sections': [
            {'label': 'Monetization', 'graphic': {'kind': 'progress', 'title': '⏳ Watch time', 'from': '200 घंटे', 'to': '4000 घंटे', 'left': 'अभी', 'right': 'Monetization के लिए', 'line': 1, 'stop': 0.08, 'tags': ['😟 बहुत दूर है']},
             'lines': [
                 ('YouTube channel *monetize* करना है?', 'यूट्यूब चैनल मॉनेटाइज़ करना है?'),
                 ('_4000 घंटे_ watch time चाहिए…', 'चार हज़ार घंटे वॉच टाइम चाहिए…'),
                 ('और आपके हैं सिर्फ़ *200*?', 'और आपके हैं सिर्फ़ दो सौ?'),
             ]},
            {'label': 'दिक्कत', 'graphic': {'kind': 'yt', 'title': 'मेरा नया video', 'views': '87', 'subs': '310', 'warn': 'कोई देख ही नहीं रहा', 'warnLine': 0},
             'lines': [
                 ('Video डालते हो, पर कोई *देखता* ही नहीं।', 'वीडियो डालते हो, पर कोई देखता ही नहीं।'),
                 ('क्योंकि video _नए लोगों_ तक पहुँचता ही नहीं।', 'क्योंकि वीडियो, नए लोगों तक पहुँचता ही नहीं।'),
             ]},
            {'label': 'सावधान', 'graphic': {'kind': 'compare',
                                            'left': {'label': 'Fake watch time', 'items': ['YouTube पकड़ लेता है', 'Monetization reject', 'Channel खतरे में'], 'ok': False},
                                            'right': {'label': 'Google Ads', 'items': ['असली लोग', 'Policy के अंदर', 'असली subscribers'], 'ok': True}},
             'lines': [
                 ('और *instant watch time* वाले fake package?', 'और इंस्टेंट वॉच टाइम वाले फ़ेक पैकेज?'),
                 ('YouTube पकड़ लेता है, _monetization reject_,', 'यूट्यूब पकड़ लेता है, मॉनेटाइज़ेशन रिजेक्ट,'),
                 ('और channel भी *खतरे* में!', 'और चैनल भी ख़तरे में!'),
             ]},
            {'label': 'सही तरीका', 'graphic': {'kind': 'map', 'title': 'Target location', 'region': 'Punjab', 'cities': CITIES},
             'lines': [
                 ('*Social Partner Digital* से, Google Ads पर,', 'सोशल पार्टनर डिजिटल से, गूगल ऐड्स पर,'),
                 ('अपना video _सही audience_ तक पहुँचाओ।', 'अपना वीडियो, सही ऑडियंस तक पहुँचाओ।'),
             ]},
            {'label': 'नतीजा', 'graphic': {'kind': 'tips', 'step': 'फ़ायदा', 'items': [
                {'icon': '👀', 'title': 'असली लोग देखेंगे', 'sub': 'Google Ads से, सही audience'},
                {'icon': '🔔', 'title': 'पसंद आया तो subscribe', 'sub': 'नए fans'},
                {'icon': '📈', 'title': 'Channel असली तरीके से बढ़े', 'sub': 'बाकी videos भी देखें'},
            ]},
             'lines': [
                 ('असली लोग आपका *video* देखेंगे।', 'असली लोग आपका वीडियो देखेंगे।'),
                 ('पसंद आया तो _subscribe_ करेंगे,', 'पसंद आया, तो सब्सक्राइब करेंगे,'),
                 ('और channel *असली* तरीके से बढ़ेगा।', 'और चैनल, असली तरीके से बढ़ेगा।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE,
             'lines': [('_1 लाख views_ सिर्फ़ ₹4000 में।', 'एक लाख व्यूज़, सिर्फ़ चार हज़ार रुपये में।')]},
            {**CTA, 'graphic': {**CTA['graphic'], 'top': '📈 Channel को असली तरीके से बढ़ाओ',
                                'note': '* Google Ads paid promotion · Monetization की गारंटी नहीं, फ़ैसला YouTube का होता है', 'whose': 'आपके channel का'},
             'lines': CTA['lines'][:2] + [('_Social Partner Digital_, आपके channel का *growth partner*।', 'सोशल पार्टनर डिजिटल, आपके चैनल का ग्रोथ पार्टनर।')]},
        ],
    },
]

# ── YouTuber series (honest: real viewers via Google Ads, no guarantees) ──
YT_CTA = {**CTA, 'graphic': {**CTA['graphic'], 'top': '📈 आज ही अपना video promote करो',
                             'note': '* Google Ads paid promotion · नतीजे content और settings पे depend करते हैं', 'whose': 'आपके channel का'},
          'lines': CTA['lines'][:2] + [('_Social Partner Digital_, आपके channel का *growth partner*।', 'सोशल पार्टनर डिजिटल, आपके चैनल का ग्रोथ पार्टनर।')]}

TRENDS += [
    {
        'id': 'yt-new-video',
        'title': 'Naya video, views nahi',
        'sections': [
            {'label': 'नया video', 'graphic': {'kind': 'yt', 'title': 'मेरा नया vlog 🎬', 'views': '43', 'subs': '520', 'warn': '2 दिन, सिर्फ़ 43 views', 'warnLine': 1},
             'lines': [
                 ('पूरे हफ़्ते की *मेहनत* से video बनाया,', 'पूरे हफ़्ते की मेहनत से वीडियो बनाया,'),
                 ('और दो दिन में सिर्फ़ _43 views_?', 'और दो दिन में, सिर्फ़ तैंतालीस व्यूज़?'),
             ]},
            {'label': 'वजह', 'graphic': {'kind': 'think', 'icon': '🤔', 'text': 'Video *दिखा* ही नहीं'},
             'lines': [
                 ('दिक्कत video में नहीं,', 'दिक्कत वीडियो में नहीं,'),
                 ('दिक्कत ये है कि video _लोगों तक_ पहुँचा ही नहीं।', 'दिक्कत ये है, कि वीडियो लोगों तक पहुँचा ही नहीं।'),
             ]},
            {'label': 'हल', 'graphic': {'kind': 'ad', 'title': 'मेरा नया vlog 🎬', 'skipLine': 1},
             'lines': [
                 ('Google Ads से आपका video, YouTube पे *ad* बनकर चलता है।', 'गूगल ऐड्स से आपका वीडियो, यूट्यूब पे ऐड बनकर चलता है।'),
                 ('जिसे पसंद आया, वो _पूरा_ देखता है।', 'जिसे पसंद आया, वो पूरा देखता है।'),
             ]},
            {'label': 'कब', 'graphic': {'kind': 'checklist', 'title': 'Launch plan', 'tag': 'हर नया video', 'items': ['Video upload करो', 'Link हमें भेजो', 'Audience चुनो', 'Campaign live'], 'button': 'Upload वाले दिन ही promotion'},
             'lines': [
                 ('Video upload करो,', 'वीडियो अपलोड करो,'),
                 ('हमें *link* भेजो,', 'हमें लिंक भेजो,'),
                 ('और उसी दिन _campaign_ live।', 'और उसी दिन कैंपेन लाइव।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE, 'lines': PRICE_LINES},
            YT_CTA,
        ],
    },
    {
        'id': 'yt-vlogger-local',
        'title': 'Punjab vloggers local audience',
        'sections': [
            {'label': 'Vloggers', 'graphic': {'kind': 'who', 'items': [['🚜', 'Village vlogs'], ['🍲', 'Food vlogs'], ['✈️', 'Travel vlogs'], ['😂', 'Comedy']]},
             'lines': [
                 ('Village vlog हो, *food* vlog हो,', 'विलेज व्लॉग हो, फ़ूड व्लॉग हो,'),
                 ('या _comedy_ channel,', 'या कॉमेडी चैनल,'),
             ]},
            {'label': 'सवाल', 'graphic': {'kind': 'think', 'icon': '🎯', 'text': 'Audience *कहाँ* है?'},
             'lines': [
                 ('आपकी *Punjabi* audience कहाँ है?', 'आपकी पंजाबी ऑडियंस कहाँ है?'),
                 ('_Punjab_ में!', 'पंजाब में!'),
             ]},
            {'label': 'Targeting', 'graphic': {'kind': 'map', 'title': 'Target location', 'region': 'Punjab', 'cities': CITIES},
             'lines': [
                 ('*Punjab display* से, आपका video सिर्फ़ Punjab के लोगों को।', 'पंजाब डिस्प्ले से, आपका वीडियो, सिर्फ़ पंजाब के लोगों को।'),
                 ('_State display_ से, आपकी चुनी हुई state में।', 'स्टेट डिस्प्ले से, आपकी चुनी हुई स्टेट में।'),
             ]},
            {'label': 'फ़ायदा', 'graphic': {'kind': 'tips', 'step': 'फ़ायदा', 'items': [
                {'icon': '🗣️', 'title': 'आपकी भाषा वाले लोग', 'sub': 'जो content समझें'},
                {'icon': '💬', 'title': 'ज़्यादा comments', 'sub': 'अपनापन लगता है'},
                {'icon': '🔔', 'title': 'असली subscribers', 'sub': 'जो दोबारा आएँ'},
            ]},
             'lines': [
                 ('सही लोग देखेंगे, तो *comments* भी आएँगे,', 'सही लोग देखेंगे, तो कमेंट्स भी आएँगे,'),
                 ('और बनेंगे _असली subscribers_।', 'और बनेंगे, असली सब्सक्राइबर्स।'),
             ]},
            {'label': 'कीमत', 'graphic': PRICE, 'lines': PRICE_LINES},
            YT_CTA,
        ],
    },
    {
        'id': 'yt-fake-subs',
        'title': 'Fake subscribers ka nuksan',
        'sections': [
            {'label': 'Offer', 'graphic': {'kind': 'alert', 'icon': '⚠️', 'title': '"1000 subscribers ₹500"', 'text': 'सस्ता… पर महँगा पड़ेगा', 'line': 1},
             'lines': [
                 ('*1000 subscribers*, सिर्फ़ ₹500?', 'एक हज़ार सब्सक्राइबर्स, सिर्फ़ पाँच सौ रुपये?'),
                 ('रुको! ये _सस्ता_ सौदा बहुत महँगा पड़ेगा।', 'रुको! ये सस्ता सौदा, बहुत महँगा पड़ेगा।'),
             ]},
            {'label': 'नुकसान', 'graphic': {'kind': 'yt', 'title': 'मेरा नया video', 'views': '12', 'subs': '1.2K', 'warn': '1200 subscribers, 12 views?', 'warnLine': 1},
             'lines': [
                 ('*नकली* subscribers, आपके videos नहीं देखते।', 'नकली सब्सक्राइबर्स, आपके वीडियोज़ नहीं देखते।'),
                 ('Subscribers 1200… और views? _सिर्फ़ 12_।', 'सब्सक्राइबर्स, बारह सौ। और व्यूज़? सिर्फ़ बारह।'),
                 ('और YouTube इन्हें *हटा* भी सकता है।', 'और यूट्यूब, इन्हें हटा भी सकता है।'),
             ]},
            {'label': 'फ़र्क', 'graphic': {'kind': 'compare',
                                          'left': {'label': 'Fake subscribers', 'items': ['Videos नहीं देखते', 'YouTube हटा सकता है', 'Channel खतरे में'], 'ok': False},
                                          'right': {'label': 'Google Ads', 'items': ['असली लोग देखते हैं', 'Policy के अंदर', 'असली fans'], 'ok': True}},
             'lines': [
                 ('Google Ads में, *असली लोग* आपका video देखते हैं।', 'गूगल ऐड्स में, असली लोग आपका वीडियो देखते हैं।'),
                 ('पसंद आया, तो खुद _subscribe_ करते हैं।', 'पसंद आया, तो ख़ुद सब्सक्राइब करते हैं।'),
             ]},
            TYPES,
            {'label': 'कीमत', 'graphic': PRICE, 'lines': PRICE_LINES},
            YT_CTA,
        ],
    },
]

# ── News series (researched 19 Dec 2026) ──────────────────────────────
# Plain news reels: only the logo, no price, phone or offer.
# - Instagram AI label rule from 2 Dec 2026 (secondary): https://postd.ai/blog/news/instagram-new-features-december-2026
# - YouTube $20 payment threshold test, USA/India/Indonesia (secondary): https://socialbee.com/blog/youtube-updates/
# - YouTube video channel banners, 15 Dec 2026: https://www.storyboard18.com/advertising/youtube-rolls-out-looping-video-banners-for-channel-pages-ws-l-116866.htm
#   and https://www.buzzincontent.com/news/youtube-upgrades-channel-banners-with-looping-videos-on-mobile-and-desktop-12913445
OUTRO = {'label': 'Follow', 'graphic': {'kind': 'logo'},
         'lines': [('ऐसी ही *updates* के लिए, _follow_ करो।', 'ऐसी ही अपडेट्स के लिए, फ़ॉलो करो।')]}

NEWS = [
    {
        'id': 'news-ai-label',
        'plain': True,
        'title': 'Instagram AI label rule',
        'sections': [
            {'label': 'नया rule', 'graphic': {'kind': 'news', 'source': 'Instagram', 'date': '2 Dec 2026', 'headline': 'AI content पे\n*label ज़रूरी*', 'sub': 'रिपोर्ट्स के मुताबिक', 'stamp': '🔥 NEWS', 'stampLine': 1},
             'lines': [
                 ('Instagram पे *नया rule*!', 'इंस्टाग्राम पे नया रूल!'),
                 ('असली जैसा दिखने वाला _AI content_, अब label के साथ।', 'असली जैसा दिखने वाला, ए आई कंटेंट, अब लेबल के साथ।'),
             ]},
            {'label': 'किस पे', 'graphic': {'kind': 'checklist', 'heading': '🏷️ किस पे label?', 'title': 'Instagram', 'tag': 'उदाहरण', 'items': ['असली जैसी AI photo', 'असली जैसा AI video', 'AI से बदली आवाज़ या चेहरा'], 'button': 'जो असली लगे, उस पे label'},
             'lines': [
                 ('जैसे, असली जैसी दिखने वाली *AI photo*,', 'जैसे, असली जैसी दिखने वाली, ए आई फ़ोटो,'),
                 ('AI से बना _realistic video_,', 'ए आई से बना, रियलिस्टिक वीडियो,'),
                 ('या AI से बदली *आवाज़* या चेहरा।', 'या ए आई से बदली आवाज़, या चेहरा।'),
             ]},
            {'label': 'असर', 'graphic': {'kind': 'compare',
                                        'left': {'label': 'Label नहीं', 'items': ['नए लोगों को नहीं दिखेगा', 'Reach कम', 'सिर्फ़ followers तक'], 'ok': False},
                                        'right': {'label': 'Label लगाया', 'items': ['Rule के अंदर', 'Reach सुरक्षित', 'भरोसा बना रहे'], 'ok': True}},
             'lines': [
                 ('रिपोर्ट्स के मुताबिक, label नहीं लगाया, तो *नए लोगों* को recommend नहीं होगा।', 'रिपोर्ट्स के मुताबिक, लेबल नहीं लगाया, तो नए लोगों को रिकमेंड नहीं होगा।'),
                 ('यानी reach, _सिर्फ़ followers_ तक।', 'यानी रीच, सिर्फ़ फ़ॉलोअर्स तक।'),
             ]},
            {'label': 'क्या करें', 'graphic': {'kind': 'think', 'icon': '🏷️', 'text': '*Label* ज़रूरी'},
             'lines': [
                 ('तो AI से बना content डालो, तो *label* ज़रूर लगाओ।', 'तो ए आई से बना कंटेंट डालो, तो लेबल ज़रूर लगाओ।'),
                 ('Label लगाओ, _reach बचाओ_।', 'लेबल लगाओ, रीच बचाओ।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'news-yt-payout',
        'plain': True,
        'title': 'YouTube 20 dollar payout test',
        'sections': [
            {'label': 'खबर', 'graphic': {'kind': 'news', 'source': 'YouTube', 'date': 'Dec 2026', 'headline': 'Payment सीमा\n*$100 → $20*', 'sub': 'Test · कुछ creators · रिपोर्ट्स के मुताबिक', 'stamp': '💰 NEWS', 'stampLine': 1},
             'lines': [
                 ('YouTube creators के लिए *अच्छी खबर*!', 'यूट्यूब क्रिएटर्स के लिए, अच्छी ख़बर!'),
                 ('रिपोर्ट्स के मुताबिक, India में कुछ creators के लिए,', 'रिपोर्ट्स के मुताबिक, इंडिया में कुछ क्रिएटर्स के लिए,'),
                 ('payment की सीमा, _100 डॉलर से 20 डॉलर_ करने का test चल रहा है।', 'पेमेंट की सीमा, सौ डॉलर से बीस डॉलर करने का टेस्ट चल रहा है।'),
             ]},
            {'label': 'फ़र्क', 'graphic': {'kind': 'compare',
                                          'left': {'label': 'पहले', 'items': ['$100 पूरे होने तक रुको', 'छोटे channels को महीनों लगते', 'कमाई अटकी रहती'], 'ok': False},
                                          'right': {'label': 'Test में', 'items': ['सिर्फ़ $20 पे payment', 'कमाई जल्दी हाथ में', 'छोटे creators को फ़ायदा'], 'ok': True}},
             'lines': [
                 ('पहले, सौ डॉलर पूरे होने तक *इंतज़ार*।', 'पहले, सौ डॉलर पूरे होने तक इंतज़ार।'),
                 ('छोटे channels को इसमें _महीनों_ लग जाते थे।', 'छोटे चैनल्स को इसमें, महीनों लग जाते थे।'),
                 ('अब test में, बीस डॉलर पे ही *payment*।', 'अब टेस्ट में, बीस डॉलर पे ही पेमेंट।'),
             ]},
            {'label': 'ध्यान दें', 'graphic': {'kind': 'think', 'icon': '🧪', 'text': 'अभी सिर्फ़ *test*'},
             'lines': [
                 ('पर ध्यान रहे, ये अभी *test* है,', 'पर ध्यान रहे, ये अभी टेस्ट है,'),
                 ('_सबके लिए_ नहीं।', 'सबके लिए नहीं।'),
                 ('अपना YouTube Studio *check* करते रहो।', 'अपना यूट्यूब स्टूडियो, चेक करते रहो।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'news-yt-banner',
        'plain': True,
        'title': 'YouTube video channel banners',
        'sections': [
            {'label': 'नया feature', 'graphic': {'kind': 'news', 'source': 'YouTube', 'date': '15 Dec 2026', 'headline': 'Channel banner अब\n*video* में', 'sub': 'Mobile और desktop पे rollout', 'stamp': '🎬 NEW', 'stampLine': 1},
             'lines': [
                 ('YouTube channel का banner, अब *video* बन सकता है!', 'यूट्यूब चैनल का बैनर, अब वीडियो बन सकता है!'),
                 ('YouTube के CEO _Neal Mohan_ ने इसका ऐलान किया।', 'यूट्यूब के सी ई ओ, नील मोहन ने इसका ऐलान किया।'),
             ]},
            {'label': 'कैसे', 'graphic': {'kind': 'checklist', 'heading': '🎬 Video banner', 'title': 'YouTube', 'tag': 'कैसे काम करता है', 'items': ['Horizontal video से clip', 'बिना आवाज़ के', 'Loop में चलता है', 'Mobile और desktop'], 'button': 'धीरे-धीरे सबके लिए'},
             'lines': [
                 ('आपकी किसी *horizontal video* से एक clip,', 'आपकी किसी हॉरिज़ॉन्टल वीडियो से, एक क्लिप,'),
                 ('बिना आवाज़ के, _loop_ में चलेगी,', 'बिना आवाज़ के, लूप में चलेगी,'),
                 ('*mobile* और desktop, दोनों पे।', 'मोबाइल और डेस्कटॉप, दोनों पे।'),
             ]},
            {'label': 'Tips', 'graphic': {'kind': 'tips', 'step': 'Tip', 'items': [
                {'icon': '⭐', 'title': 'सबसे अच्छा moment', 'sub': 'जो सबसे ज़्यादा पसंद आया'},
                {'icon': '🪪', 'title': 'Channel की पहचान', 'sub': 'देखते ही समझ आए'},
                {'icon': '✂️', 'title': 'छोटी, साफ़ clip', 'sub': 'बिना text के भी समझ आए'},
            ]},
             'lines': [
                 ('Tip: अपने *सबसे अच्छे* moment की clip लगाओ,', 'टिप: अपने सबसे अच्छे मोमेंट की क्लिप लगाओ,'),
                 ('ताकि नया visitor, _पहली नज़र_ में समझ जाए,', 'ताकि नया विज़िटर, पहली नज़र में समझ जाए,'),
                 ('कि आपका channel *किस बारे* में है।', 'कि आपका चैनल, किस बारे में है।'),
             ]},
            OUTRO,
        ],
    },
]
TRENDS += NEWS
