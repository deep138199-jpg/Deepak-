"""10 shorts on ideas from the podcast "Build A Million-Dollar Business Using
AI Agents & Automations" (Vaibhav Sisinty on Figuring Out with Raj Shamani,
FO602, https://youtu.be/Vq4w8JAWjtE).

Original graphics and AI voice; no footage, audio or quotes from the episode.
Only the episode's main ideas are used (orchestration > coding, the SCALE
stages, agent use cases), as reported by third-party summaries (see
PODCAST_SOURCES.md). How each stage is explained, the examples and the tips
are our own and are labelled that way on screen.

Same format as reels.py: section = label, graphic, lines; line = (caption, spoken).
"""

CREDIT = 'PODCAST · VAIBHAV SISINTY × RAJ SHAMANI'

SHORTS = [
    # 1 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-orchestration',
        'title': 'AI ka asli skill: orchestration',
        'sections': [
            {'label': 'sawaal', 'graphic': {'kind': 'title', 'kicker': CREDIT, 'big': 'Coding nahi,\n*orchestration*', 'sub': 'AI ka asli skill'},
             'lines': [
                 ('AI se paisa banane ke liye *coding* chahiye?', 'एआई से पैसा बनाने के लिए कोडिंग चाहिए?'),
                 ('Vaibhav Sisinty kehte hain, *nahi*.', 'वैभव सिसिंटी कहते हैं, नहीं।'),
             ]},
            {'label': '01 · matlab', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'AGENT 1', 'title': 'Research'}, {'top': 'AGENT 2', 'title': 'Likhna'}, {'top': 'AGENT 3', 'title': 'Bhejna'},
            ], 'nextLine': 1},
             'lines': [
                 ('Asli skill hai *orchestration*.', 'असली स्किल है ऑर्केस्ट्रेशन।'),
                 ('Alag alag *agents* ko ek kaam pe lagana,', 'अलग अलग एजेंट्स को एक काम पे लगाना,'),
                 ('shuru se *end* tak.', 'शुरू से एंड तक।'),
             ]},
            {'label': '02 · jaise', 'graphic': {'kind': 'title', 'kicker': 'MISAAL', 'big': 'Aap *conductor*,\nAI orchestra', 'sub': 'Har agent ek instrument'},
             'lines': [
                 ('Jaise orchestra ka *conductor*.', 'जैसे ऑर्केस्ट्रा का कंडक्टर।'),
                 ('Khud koi instrument nahi bajata,', 'ख़ुद कोई इंस्ट्रूमेंट नहीं बजाता,'),
                 ('par *gaana* wahi banata hai.', 'पर गाना वही बनाता है।'),
             ]},
            {'label': 'follow', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'AGENT'},
             'lines': [
                 ('Comment me *AGENT* likho,', 'कमेंट में एजेंट लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 2 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-scale',
        'title': 'SCALE framework',
        'sections': [
            {'label': 'framework', 'graphic': {'kind': 'title', 'kicker': CREDIT, 'big': '*SCALE*\nframework', 'sub': 'AI business ke 5 stage'},
             'lines': [
                 ('AI business ke *5 stage*.', 'एआई बिज़नेस के पाँच स्टेज।'),
                 ('Naam hai *SCALE*.', 'नाम है स्केल।'),
             ]},
            {'label': '01 · stages', 'graphic': {'kind': 'checklist', 'title': 'S · C · A · L · E', 'items': [
                {'text': 'S · Setup', 'ok': True, 'line': 0},
                {'text': 'C · Creation', 'ok': True, 'line': 1},
                {'text': 'A · Automation', 'ok': True, 'line': 2},
                {'text': 'L · Launch', 'ok': True, 'line': 3},
                {'text': 'E · Earning', 'ok': True, 'line': 4},
            ]},
             'lines': [
                 ('*S*, Setup.', 'एस, सेटअप।'),
                 ('*C*, Creation.', 'सी, क्रिएशन।'),
                 ('*A*, Automation.', 'ए, ऑटोमेशन।'),
                 ('*L*, Launch.', 'एल, लॉन्च।'),
                 ('*E*, Earning.', 'ई, अर्निंग।'),
             ]},
            {'label': '02 · point', 'graphic': {'kind': 'title', 'kicker': 'POINT', 'big': 'Har stage =\n*ek mauka*', 'sub': 'Har stage pe service bik sakti hai'},
             'lines': [
                 ('Har stage pe ek *gap* hai,', 'हर स्टेज पे एक गैप है,'),
                 ('aur har gap ek *business*.', 'और हर गैप एक बिज़नेस।'),
             ]},
            {'label': 'series', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SCALE'},
             'lines': [
                 ('Har stage pe *alag short* aa raha hai.', 'हर स्टेज पे अलग शॉर्ट आ रहा है।'),
                 ('*Follow* karo!', 'फ़ॉलो करो!'),
             ]},
        ],
    },
    # 3 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-setup',
        'title': 'SCALE 1/4: Setup',
        'sections': [
            {'label': 'S · setup', 'graphic': {'kind': 'title', 'kicker': 'SCALE · STAGE 1', 'big': '*S* = Setup', 'sub': 'Pehle ghar theek karo'},
             'lines': [
                 ('SCALE ka pehla stage, *Setup*.', 'स्केल का पहला स्टेज, सेटअप।'),
             ]},
            {'label': '01 · kya', 'graphic': {'kind': 'checklist', 'title': 'Setup checklist (meri list)', 'items': [
                {'text': 'Ek AI chat tool · paid ya free', 'ok': True},
                {'text': 'Apne notes · ek jagah', 'ok': True},
                {'text': 'Ek automation tool', 'ok': True},
            ]},
             'lines': [
                 ('Mere hisaab se teen cheezein:', 'मेरे हिसाब से तीन चीज़ें:'),
                 ('ek *AI tool*,', 'एक एआई टूल,'),
                 ('apne notes *ek jagah*,', 'अपने नोट्स एक जगह,'),
                 ('aur ek *automation* tool.', 'और एक ऑटोमेशन टूल।'),
             ]},
            {'label': '02 · paisa', 'graphic': {'kind': 'chat', 'who': 'Service idea', 'text': 'Chhote business ka AI setup karke do. Ek baar ka kaam, fixed fee.', 'note': 'Example · apna price khud set karo'},
             'lines': [
                 ('Business idea?', 'बिज़नेस आइडिया?'),
                 ('Doosron ka *AI setup* karke do.', 'दूसरों का एआई सेटअप करके दो।'),
             ]},
            {'label': 'follow', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SETUP'},
             'lines': [
                 ('Agla stage, *Creation*.', 'अगला स्टेज, क्रिएशन।'),
                 ('*Follow* karo!', 'फ़ॉलो करो!'),
             ]},
        ],
    },
    # 4 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-creation',
        'title': 'SCALE 2/4: Creation',
        'sections': [
            {'label': 'C · creation', 'graphic': {'kind': 'title', 'kicker': 'SCALE · STAGE 2', 'big': '*C* = Creation', 'sub': 'AI se banao'},
             'lines': [
                 ('Doosra stage, *Creation*.', 'दूसरा स्टेज, क्रिएशन।'),
             ]},
            {'label': '01 · kya', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'SCRIPT', 'title': 'Likhna'}, {'top': 'IMAGE', 'title': 'Design'}, {'top': 'VOICE', 'title': 'Awaaz'},
            ], 'nextLine': 1},
             'lines': [
                 ('Script, design, awaaz,', 'स्क्रिप्ट, डिज़ाइन, आवाज़,'),
                 ('sab *AI* ke saath.', 'सब एआई के साथ।'),
                 ('Ye short bhi *aise hi* bana hai.', 'ये शॉर्ट भी ऐसे ही बना है।'),
             ]},
            {'label': '02 · rule', 'graphic': {'kind': 'checklist', 'title': 'Mera rule', 'items': [
                {'text': 'AI draft banaye', 'ok': True, 'line': 0},
                {'text': 'Final check · insaan', 'ok': True, 'line': 1},
            ]},
             'lines': [
                 ('AI *draft* banaye,', 'एआई ड्राफ़्ट बनाए,'),
                 ('par *final check* aap karo.', 'पर फ़ाइनल चेक आप करो।'),
             ]},
            {'label': 'follow', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'CREATE'},
             'lines': [
                 ('Agla stage, *Automation*.', 'अगला स्टेज, ऑटोमेशन।'),
                 ('*Follow* karo!', 'फ़ॉलो करो!'),
             ]},
        ],
    },
    # 5 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-automation',
        'title': 'SCALE 3/4: Automation',
        'sections': [
            {'label': 'A · automation', 'graphic': {'kind': 'title', 'kicker': 'SCALE · STAGE 3', 'big': '*A* = Automation', 'sub': 'Roz ka kaam, bina aapke'},
             'lines': [
                 ('Teesra stage, *Automation*.', 'तीसरा स्टेज, ऑटोमेशन।'),
             ]},
            {'label': '01 · test', 'graphic': {'kind': 'checklist', 'title': 'Automate kab karo (mera test)', 'items': [
                {'text': 'Kaam har hafte aata hai', 'ok': True, 'line': 0},
                {'text': 'Steps har baar same', 'ok': True, 'line': 1},
                {'text': 'Galti ho toh bada nuksaan', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Jo kaam *har hafte* aata hai,', 'जो काम हर हफ़्ते आता है,'),
                 ('aur steps *same* hain, automate karo.', 'और स्टेप्स सेम हैं, ऑटोमेट करो।'),
                 ('Jahan galti mehngi, wahan *insaan* rakho.', 'जहाँ ग़लती महँगी, वहाँ इंसान रखो।'),
             ]},
            {'label': '02 · example', 'graphic': {'kind': 'alert', 'app': 'Automation · example', 'title': 'Naya lead aaya', 'text': 'Sheet me add kiya, welcome email bhej diya.', 'line': 1},
             'lines': [
                 ('Jaise naya lead aaya,', 'जैसे नया लीड आया,'),
                 ('sheet me add, aur *email* chala gaya.', 'शीट में ऐड, और ईमेल चला गया।'),
             ]},
            {'label': 'follow', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'AUTO'},
             'lines': [
                 ('Agla, *Launch* aur *Earning*.', 'अगला, लॉन्च और अर्निंग।'),
                 ('*Follow* karo!', 'फ़ॉलो करो!'),
             ]},
        ],
    },
    # 6 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-launch-earning',
        'title': 'SCALE 4/4: Launch + Earning',
        'sections': [
            {'label': 'L + E', 'graphic': {'kind': 'title', 'kicker': 'SCALE · STAGE 4 + 5', 'big': '*L* aur *E*', 'sub': 'Launch · Earning'},
             'lines': [
                 ('Aakhri do stage, *Launch* aur *Earning*.', 'आख़री दो स्टेज, लॉन्च और अर्निंग।'),
             ]},
            {'label': '01 · launch', 'graphic': {'kind': 'checklist', 'title': 'Launch (meri tip)', 'items': [
                {'text': 'Chhota version · jaldi', 'ok': True, 'line': 0},
                {'text': '10 logon se feedback', 'ok': True, 'line': 1},
            ]},
             'lines': [
                 ('Perfect ka wait mat karo.', 'परफ़ेक्ट का वेट मत करो।'),
                 ('Chhota version, *10 logon* ko dikhao.', 'छोटा वर्ज़न, दस लोगों को दिखाओ।'),
             ]},
            {'label': '02 · earning', 'graphic': {'kind': 'compare', 'right': {'label': 'Ek baar ka kaam', 'value': 'Setup fee', 'ok': True}, 'left': {'label': 'Har mahine', 'value': 'Retainer', 'ok': True}},
             'lines': [
                 ('Earning ke do raaste,', 'अर्निंग के दो रास्ते,'),
                 ('ek baar ki *setup fee*,', 'एक बार की सेटअप फ़ी,'),
                 ('ya har mahine ka *retainer*.', 'या हर महीने का रिटेनर।'),
             ]},
            {'label': 'save', 'graphic': {'kind': 'cta', 'mode': 'save'},
             'lines': [
                 ('Poori SCALE series *save* karo,', 'पूरी स्केल सीरीज़ सेव करो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 7 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-user-vs-builder',
        'title': 'Chatbot user vs agent builder',
        'sections': [
            {'label': 'kaun?', 'graphic': {'kind': 'title', 'kicker': CREDIT, 'big': 'User ya\n*builder*?', 'sub': 'Paisa kiske paas jayega'},
             'lines': [
                 ('AI ka paisa kiske paas jayega?', 'एआई का पैसा किसके पास जाएगा?'),
             ]},
            {'label': '01 · farak', 'graphic': {'kind': 'compare', 'right': {'label': 'Sirf chatbot', 'value': 'Sawaal · jawab', 'ok': False}, 'left': {'label': 'Agent builder', 'value': 'Kaam poora', 'ok': True}},
             'lines': [
                 ('Sirf *chatbot* use karne wale ke paas nahi.', 'सिर्फ़ चैटबॉट यूज़ करने वाले के पास नहीं।'),
                 ('Jo *agents* jodkar kaam poora karwata hai,', 'जो एजेंट्स जोड़कर काम पूरा करवाता है,'),
                 ('uske paas. Podcast ka *main point* yahi.', 'उसके पास। पॉडकास्ट का मेन पॉइंट यही।'),
             ]},
            {'label': '02 · shuru', 'graphic': {'kind': 'chat', 'who': 'Pehla step (meri tip)', 'text': 'Apna ek kaam chuno jo har hafte 1 ghanta khata hai. Usko agent ko do.', 'note': 'Ek kaam se shuru'},
             'lines': [
                 ('Shuru kaise karo?', 'शुरू कैसे करो?'),
                 ('Apna *ek* weekly kaam agent ko do.', 'अपना एक वीकली काम एजेंट को दो।'),
             ]},
            {'label': 'comment', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'BUILDER'},
             'lines': [
                 ('Aap kaun ho? *BUILDER* likho,', 'आप कौन हो? बिल्डर लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 8 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-agent-uses',
        'title': '4 kaam jo AI agent kar sakta hai',
        'sections': [
            {'label': '4 kaam', 'graphic': {'kind': 'title', 'kicker': CREDIT, 'big': '*4 kaam*\nAI agent ke', 'sub': 'Podcast me demo hue'},
             'lines': [
                 ('Podcast me *4 agents* ke demo dikhe.', 'पॉडकास्ट में चार एजेंट्स के डेमो दिखे।'),
             ]},
            {'label': '01 · list', 'graphic': {'kind': 'tools', 'items': [
                {'abbr': 'Ad', 'name': 'Ads', 'what': 'campaigns'},
                {'abbr': 'Em', 'name': 'Email', 'what': 'inbox'},
                {'abbr': 'He', 'name': 'Health', 'what': 'data'},
                {'abbr': 'Re', 'name': 'Reports', 'what': 'business'},
            ]},
             'lines': [
                 ('*Ads* sambhalna,', 'ऐड्स संभालना,'),
                 ('*email* ka kaam,', 'ईमेल का काम,'),
                 ('*health data* samajhna,', 'हेल्थ डेटा समझना,'),
                 ('aur business ki *report*.', 'और बिज़नेस की रिपोर्ट।'),
             ]},
            {'label': '02 · aapke liye', 'graphic': {'kind': 'checklist', 'title': 'Aapke liye kaunsa?', 'items': [
                {'text': 'Creator · email + reports', 'ok': True},
                {'text': 'Shop · ads + reports', 'ok': True},
            ]},
             'lines': [
                 ('Creator ho, toh *email* aur *report* se shuru.', 'क्रिएटर हो, तो ईमेल और रिपोर्ट से शुरू।'),
                 ('Dukaan ho, toh *ads*.', 'दुकान हो, तो ऐड्स।'),
             ]},
            {'label': 'comment', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'DEMO'},
             'lines': [
                 ('Kaunsa chahiye? Comment karo,', 'कौनसा चाहिए? कमेंट करो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 9 ─────────────────────────────────────────────────────────────
    {
        'id': 'pod-agent-sop',
        'title': 'Agent ko SOP do',
        'sections': [
            {'label': 'galti', 'graphic': {'kind': 'title', 'kicker': 'AI AGENTS', 'big': 'Agent *galat*\nkaam karta hai?', 'sub': 'Galti agent ki nahi'},
             'lines': [
                 ('Aapka AI agent *galat* kaam karta hai?', 'आपका एआई एजेंट ग़लत काम करता है?'),
                 ('Galti uski *nahi* hai.', 'ग़लती उसकी नहीं है।'),
             ]},
            {'label': '01 · kyun', 'graphic': {'kind': 'title', 'kicker': 'SOCHO', 'big': 'Naya employee,\n*bina SOP*', 'sub': 'Woh bhi galti karega'},
             'lines': [
                 ('Agent ek naye *employee* jaisa hai.', 'एजेंट एक नए एम्प्लॉई जैसा है।'),
                 ('Bina instructions ke woh *andaaza* lagata hai.', 'बिना इंस्ट्रक्शन्स के वो अंदाज़ा लगाता है।'),
             ]},
            {'label': '02 · SOP', 'graphic': {'kind': 'checklist', 'title': 'Achha SOP', 'items': [
                {'text': 'Goal · ek line', 'ok': True, 'line': 0},
                {'text': 'Steps · number me', 'ok': True, 'line': 1},
                {'text': 'Kab rukna hai · aapse poochhe', 'ok': True, 'line': 2},
            ]},
             'lines': [
                 ('Ek line ka *goal*,', 'एक लाइन का गोल,'),
                 ('numbered *steps*,', 'नंबर्ड स्टेप्स,'),
                 ('aur kab *rukkar poochhe*.', 'और कब रुककर पूछे।'),
             ]},
            {'label': 'comment', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SOP'},
             'lines': [
                 ('Template chahiye? *SOP* likho,', 'टेम्पलेट चाहिए? एस ओ पी लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 10 ────────────────────────────────────────────────────────────
    {
        'id': 'pod-first-agent',
        'title': 'Pehla agent: weekly report',
        'sections': [
            {'label': 'pehla agent', 'graphic': {'kind': 'title', 'kicker': 'AI AGENTS', 'big': 'Pehla agent,\n*aaj hi*', 'sub': 'Weekly report agent'},
             'lines': [
                 ('Pehla AI agent *aaj hi* banao.', 'पहला एआई एजेंट आज ही बनाओ।'),
             ]},
            {'label': '01 · prompt', 'graphic': {'kind': 'chat', 'who': 'Agent ko prompt', 'text': 'Har Monday: pichhle hafte ke views, sales aur leads padho. 5 line ki report do, aur 1 cheez batao jo is hafte badalni hai.', 'note': 'Apna data source jodo'},
             'lines': [
                 ('Har *Monday*, pichhle hafte ka data padhe,', 'हर मंडे, पिछले हफ़्ते का डेटा पढ़े,'),
                 ('*5 line* ki report de,', 'पाँच लाइन की रिपोर्ट दे,'),
                 ('aur *ek* cheez bataye jo badalni hai.', 'और एक चीज़ बताए जो बदलनी है।'),
             ]},
            {'label': '02 · kyun', 'graphic': {'kind': 'number', 'label': 'REPORT KA TIME · example', 'from': '60 min', 'to': '5 min', 'badge': 'HAR HAFTE', 'switchLine': 1},
             'lines': [
                 ('Ghante bhar ka kaam,', 'घंटे भर का काम,'),
                 ('*paanch minute* me padh lo.', 'पाँच मिनट में पढ़ लो।'),
             ]},
            {'label': 'share', 'graphic': {'kind': 'cta', 'mode': 'share', 'word': 'Business wala dost'},
             'lines': [
                 ('Share karo us dost ko jiska *business* hai,', 'शेयर करो उस दोस्त को जिसका बिज़नेस है,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
]
