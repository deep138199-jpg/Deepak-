"""The 10 reels: script lines and graphics, one dict per reel.

Each section: label, graphic, lines. A line is (caption, spoken):
- caption: Hinglish shown on screen; *stars* mark the accent word(s)
- spoken: Devanagari text the voice reads (correct pronunciation)
A graphic item appears when its line starts: item i -> line i of the section,
unless it sets "line".

Facts were checked on 16 Dec 2026 (see SOURCES.md); claims that sources
disagreed on are left out or hedged.
"""

REELS = [
    # 1 ─────────────────────────────────────────────────────────────
    {
        'id': 'yt-8000-hours',
        'title': 'YouTube monetization double',
        'sections': [
            {'label': 'naya rule', 'graphic': {'kind': 'number', 'label': 'WATCH HOURS · naye channels', 'from': '4,000', 'to': '8,000', 'badge': '1 FEB 2027', 'switchLine': 2},
             'lines': [
                 ('YouTube monetization *double* ho gaya.', 'यूट्यूब मॉनेटाइज़ेशन डबल हो गया।'),
                 ('1 Feb 2027 se', 'एक फ़रवरी, दो हज़ार सत्ताईस से'),
                 ('4,000 nahi, *8,000* ghante.', 'चार हज़ार नहीं, आठ हज़ार घंटे।'),
             ]},
            {'label': '01 · kya badla', 'graphic': {'kind': 'table', 'head': ['', 'Abhi', '1 Feb se'], 'rows': [
                ['Subscribers', '1,000', '1,000'],
                ['Watch hours (365 din)', '4,000', '8,000'],
                ['Shorts views (90 din)', '1 Cr', '2 Cr'],
            ], 'rowLines': [0, 1, 2]},
             'lines': [
                 ('Subscribers wahi *1,000*.', 'सब्सक्राइबर्स वही, एक हज़ार।'),
                 ('Watch hours *8,000*, 365 din me.', 'वॉच आवर्स आठ हज़ार, तीन सौ पैंसठ दिन में।'),
                 ('Ya Shorts pe *2 crore* views,', 'या शॉर्ट्स पे दो करोड़ व्यूज़,'),
                 ('sirf 90 din me.', 'सिर्फ़ नब्बे दिन में।'),
             ]},
            {'label': '02 · kis pe', 'graphic': {'kind': 'checklist', 'title': 'Kis pe lagega?', 'items': [
                {'text': 'Existing partners · status safe', 'ok': True, 'line': 1},
                {'text': 'Naye applicants · 8,000 hours', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Jo pehle se *partner* hain,', 'जो पहले से पार्टनर हैं,'),
                 ('unka status *safe* hai.', 'उनका स्टेटस सेफ़ है।'),
                 ('Naye channels pe *lagega*.', 'नए चैनल्स पे लगेगा।'),
             ]},
            {'label': 'aapka channel?', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'HOURS'},
             'lines': [
                 ('Aapka channel kahan hai?', 'आपका चैनल कहाँ है?'),
                 ('Comment me *HOURS* likho.', 'कमेंट में आवर्स लिखो।'),
                 ('Aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 2 ─────────────────────────────────────────────────────────────
    {
        'id': 'ig-ai-label',
        'title': 'Instagram AI label rule',
        'sections': [
            {'label': 'warning', 'graphic': {'kind': 'number', 'label': 'NON-FOLLOWER REACH · example', 'from': '12,400', 'to': '0', 'badge': 'NO AI LABEL', 'switchLine': 1, 'bad': True},
             'lines': [
                 ('AI photo daali, *label* nahi lagaya?', 'एआई फ़ोटो डाली, लेबल नहीं लगाया?'),
                 ('Toh reach *gayi*.', 'तो रीच गई।'),
             ]},
            {'label': '01 · naya rule', 'graphic': {'kind': 'title', 'kicker': '2 DEC 2026 SE · META', 'big': 'Realistic AI =\n*label* zaroori', 'sub': 'Instagram · Facebook · Threads'},
             'lines': [
                 ('2 December se Meta ka *naya rule*.', 'दो दिसंबर से मेटा का नया रूल।'),
                 ('Realistic AI photo, video ya audio pe', 'रियलिस्टिक एआई फ़ोटो, वीडियो या ऑडियो पे'),
                 ('*AI label* zaroori hai.', 'एआई लेबल ज़रूरी है।'),
             ]},
            {'label': '02 · nahi lagaya toh', 'graphic': {'kind': 'checklist', 'title': 'Label nahi lagaya toh', 'items': [
                {'text': 'Post delete nahi hogi', 'ok': True, 'line': 0},
                {'text': 'Non-followers ko recommend nahi', 'ok': False, 'line': 1},
                {'text': 'Baar baar · poora profile', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Post delete nahi hogi,', 'पोस्ट डिलीट नहीं होगी,'),
                 ('par *non-followers* ko nahi dikhegi.', 'पर नॉन-फ़ॉलोअर्स को नहीं दिखेगी।'),
                 ('Baar baar kiya, toh *poora profile*.', 'बार बार किया, तो पूरा प्रोफ़ाइल।'),
             ]},
            {'label': '03 · fix', 'graphic': {'kind': 'phone', 'title': 'New reel · settings', 'rows': ['Tag people', 'Add location', 'AI label'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('Fix simple hai:', 'फ़िक्स सिंपल है:'),
                 ('post me *AI label* on karo.', 'पोस्ट में एआई लेबल ऑन करो।'),
                 ('Cartoon style pe *zaroorat nahi*.', 'कार्टून स्टाइल पे ज़रूरत नहीं।'),
             ]},
            {'label': 'share karo', 'graphic': {'kind': 'cta', 'mode': 'share', 'word': 'AI wala dost'},
             'lines': [
                 ('Share karo us dost ko', 'शेयर करो उस दोस्त को'),
                 ('jo *AI photos* daalta hai.', 'जो एआई फ़ोटोज़ डालता है।'),
                 ('Aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 3 ─────────────────────────────────────────────────────────────
    {
        'id': 'free-ai-2026',
        'title': 'Free AI offers ka sach',
        'sections': [
            {'label': 'sach', 'graphic': {'kind': 'title', 'kicker': 'INDIA · DEC 2026', 'big': 'Free AI ka *sach*', 'sub': 'Kya abhi bhi free hai?'},
             'lines': [
                 ('Free AI subscription *abhi bhi* milta hai?', 'फ़्री एआई सब्सक्रिप्शन अभी भी मिलता है?'),
                 ('Seedha *sach* sunlo.', 'सीधा सच सुन लो।'),
             ]},
            {'label': '01 · khatam', 'graphic': {'kind': 'checklist', 'title': 'Ye offers khatam', 'items': [
                {'text': 'ChatGPT Go · free saal (naye users)', 'ok': False, 'line': 1},
                {'text': 'Perplexity Pro · Airtel', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('ChatGPT Go ka free saal', 'चैटजीपीटी गो का फ़्री साल'),
                 ('naye users ke liye *khatam*.', 'नए यूज़र्स के लिए ख़त्म।'),
                 ('Airtel wala *Perplexity* bhi khatam.', 'एयरटेल वाला परप्लेक्सिटी भी ख़त्म।'),
             ]},
            {'label': '02 · abhi chalu', 'graphic': {'kind': 'title', 'kicker': 'STUDENTS · 18+ · ELIGIBILITY CHECK KARO', 'big': 'Google AI Plus\n*1 saal free*', 'sub': 'Last date: 31 Dec 2026'},
             'lines': [
                 ('Students ke liye *Google AI Plus*', 'स्टूडेंट्स के लिए गूगल एआई प्लस'),
                 ('ek saal free,', 'एक साल फ़्री,'),
                 ('*31 December* tak.', 'इकतीस दिसंबर तक।'),
             ]},
            {'label': '03 · dhyan do', 'graphic': {'kind': 'number', 'label': 'FREE SAAL KE BAAD', 'from': '₹0', 'to': '₹399/mo', 'badge': 'AUTO-RENEW', 'switchLine': 1, 'bad': True},
             'lines': [
                 ('Par dhyan do,', 'पर ध्यान दो,'),
                 ('baad me *₹399 mahina* kat sakta hai.', 'बाद में तीन सौ निन्यानवे रुपये महीना कट सकता है।'),
                 ('Auto-renew *check* karo.', 'ऑटो रिन्यू चेक करो।'),
             ]},
            {'label': 'save karo', 'graphic': {'kind': 'cta', 'mode': 'save'},
             'lines': [
                 ('Is reel ko *save* karo,', 'इस रील को सेव करो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 4 ─────────────────────────────────────────────────────────────
    {
        'id': 'ig-skip-rate',
        'title': 'Instagram skip rate',
        'sections': [
            {'label': 'insights', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM INSIGHTS', 'big': '*Skip rate* dekha?', 'sub': 'Reels ka sabse seedha signal'},
             'lines': [
                 ('Instagram ka sabse *zaroori* number?', 'इंस्टाग्राम का सबसे ज़रूरी नंबर?'),
                 ('*Skip rate.*', 'स्किप रेट।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'bars', 'title': 'Viewers · har second (example)', 'values': [100, 74, 58, 49, 46, 44, 43, 42], 'marker': 3, 'markerLabel': '3 sec'},
             'lines': [
                 ('Kitne log *3 second* me', 'कितने लोग तीन सेकंड में'),
                 ('aapki reel *skip* kar dete hain.', 'आपकी रील स्किप कर देते हैं।'),
                 ('Ye Insights me *dikhta* hai.', 'ये इनसाइट्स में दिखता है।'),
             ]},
            {'label': '02 · kam karo', 'graphic': {'kind': 'checklist', 'title': 'Skip rate kam karo', 'items': [
                {'text': 'Pehla shabd 0 sec pe', 'ok': True},
                {'text': 'Pehle frame me sawaal ya number', 'ok': True},
                {'text': 'Logo intro hatao', 'ok': True},
            ]},
             'lines': [
                 ('Pehla shabd *0 second* pe bolo.', 'पहला शब्द ज़ीरो सेकंड पे बोलो।'),
                 ('Pehle frame me *sawaal* ya number.', 'पहले फ़्रेम में सवाल या नंबर।'),
                 ('Logo intro *hatao*.', 'लोगो इंट्रो हटाओ।'),
             ]},
            {'label': 'aapka number?', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': '42%'},
             'lines': [
                 ('Apna skip rate *comment* karo,', 'अपना स्किप रेट कमेंट करो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 5 ─────────────────────────────────────────────────────────────
    {
        'id': 'shorts-series',
        'title': 'YouTube Shorts series',
        'sections': [
            {'label': 'naya feature', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE SHORTS', 'big': 'Ab Shorts me\n*Season 1*', 'sub': 'Seasons · Episodes'},
             'lines': [
                 ('YouTube Shorts me ab *series* bana sakte ho.', 'यूट्यूब शॉर्ट्स में अब सीरीज़ बना सकते हो।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'S1 · E1', 'title': 'Shuruaat'}, {'top': 'S1 · E2', 'title': 'Agla step'}, {'top': 'S1 · E3', 'title': 'Final'},
            ], 'nextLine': 1},
             'lines': [
                 ('Videos ko *season* aur *episode* me jodo.', 'वीडियोज़ को सीज़न और एपिसोड में जोड़ो।'),
                 ('Ek khatam, toh *agla* khud chalega.', 'एक ख़त्म, तो अगला ख़ुद चलेगा।'),
             ]},
            {'label': '02 · fayda', 'graphic': {'kind': 'checklist', 'title': 'Fayda', 'items': [
                {'text': 'Binge watching', 'ok': True},
                {'text': 'Har episode ka apna thumbnail', 'ok': True},
            ]},
             'lines': [
                 ('Matlab *binge* watching,', 'मतलब बिंज वॉचिंग,'),
                 ('aur har episode pe apna *thumbnail*.', 'और हर एपिसोड पे अपना थंबनेल।'),
             ]},
            {'label': '03 · idea', 'graphic': {'kind': 'chat', 'who': 'Series idea', 'text': '30 din, 30 AI tools. Har din ek tool, ek episode.', 'note': 'Rollout chal raha hai · app update karo'},
             'lines': [
                 ('Idea chahiye?', 'आइडिया चाहिए?'),
                 ('*30 din, 30 AI tools.*', 'तीस दिन, तीस एआई टूल्स।'),
                 ('Rollout *chal raha* hai, check karo.', 'रोलआउट चल रहा है, चेक करो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SERIES'},
             'lines': [
                 ('Comment me *SERIES* likho,', 'कमेंट में सीरीज़ लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 6 ─────────────────────────────────────────────────────────────
    {
        'id': 'ig-content-protection',
        'title': 'Instagram content protection',
        'sections': [
            {'label': 'chori?', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM', 'big': 'Aapki reel\n*chori* hui?', 'sub': 'Repost ab pakda jayega'},
             'lines': [
                 ('Kisi ne aapki reel *chura* li?', 'किसी ने आपकी रील चुरा ली?'),
                 ('Instagram ab *pakdega*.', 'इंस्टाग्राम अब पकड़ेगा।'),
             ]},
            {'label': '01 · feature', 'graphic': {'kind': 'alert', 'app': 'Content protection', 'title': 'Match mila', 'text': 'Kisi account ne aapka original video repost kiya hai.', 'line': 2},
             'lines': [
                 ('*Content protection* feature', 'कंटेंट प्रोटेक्शन फ़ीचर'),
                 ('aapke original video ke *repost* dhoondta hai,', 'आपके ओरिजिनल वीडियो के रीपोस्ट ढूँढता है,'),
                 ('aur aapko *alert* bhejta hai.', 'और आपको अलर्ट भेजता है।'),
             ]},
            {'label': '02 · options', 'graphic': {'kind': 'checklist', 'title': 'Aap kya kar sakte ho', 'items': [
                {'text': 'Block karo', 'ok': True, 'line': 0},
                {'text': '"Original by" link lagao', 'ok': True, 'line': 1},
            ]},
             'lines': [
                 ('Phir aap *block* kar sakte ho,', 'फिर आप ब्लॉक कर सकते हो,'),
                 ('ya *original by* link laga sakte ho.', 'या ओरिजिनल बाय लिंक लगा सकते हो।'),
                 ('Ye dheere dheere *rollout* ho raha hai.', 'ये धीरे धीरे रोलआउट हो रहा है।'),
             ]},
            {'label': 'share karo', 'graphic': {'kind': 'cta', 'mode': 'share', 'word': 'Creator dost'},
             'lines': [
                 ('Share karo us creator ko', 'शेयर करो उस क्रिएटर को'),
                 ('jiski reel *chori* hoti hai.', 'जिसकी रील चोरी होती है।'),
                 ('Aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 7 ─────────────────────────────────────────────────────────────
    {
        'id': 'ig-trial-reels',
        'title': 'Instagram trial reels',
        'sections': [
            {'label': 'dar?', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM', 'big': '*Trial reels*\nuse karte ho?', 'sub': 'Nayi style, bina risk'},
             'lines': [
                 ('Nayi reel se *dar* lagta hai?', 'नई रील से डर लगता है?'),
                 ('*Trial reels* use karo.', 'ट्रायल रील्स यूज़ करो।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'compare', 'left': {'label': 'Followers', 'value': 'Nahi dikhegi', 'ok': False}, 'right': {'label': 'Non-followers', 'value': 'Pehle yahan', 'ok': True}},
             'lines': [
                 ('Trial reel pehle sirf *non-followers* ko jaati hai.', 'ट्रायल रील पहले सिर्फ़ नॉन-फ़ॉलोअर्स को जाती है।'),
                 ('Followers ko *dikhti nahi*.', 'फ़ॉलोअर्स को दिखती नहीं।'),
             ]},
            {'label': '02 · kaise', 'graphic': {'kind': 'phone', 'title': 'New reel · share', 'rows': ['Tag people', 'Add location', 'Trial'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('Share karne se pehle', 'शेयर करने से पहले'),
                 ('*Trial* option on karo.', 'ट्रायल ऑप्शन ऑन करो।'),
             ]},
            {'label': '03 · phir', 'graphic': {'kind': 'checklist', 'title': 'Result dekho', 'items': [
                {'text': 'Achhi chali · sabko share', 'ok': True},
                {'text': 'Nahi chali · koi nuksaan nahi', 'ok': True},
            ]},
             'lines': [
                 ('Achhi chali, toh *sabko* share karo.', 'अच्छी चली, तो सबको शेयर करो।'),
                 ('Nahi chali, toh *koi nuksaan* nahi.', 'नहीं चली, तो कोई नुक़सान नहीं।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'TRIAL'},
             'lines': [
                 ('Comment me *TRIAL* likho,', 'कमेंट में ट्रायल लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 8 ─────────────────────────────────────────────────────────────
    {
        'id': 'ai-editor-tools',
        'title': '5 free tools = video editor',
        'sections': [
            {'label': 'editor?', 'graphic': {'kind': 'title', 'kicker': 'AI VIDEO EDITING', 'big': '*5 free tools* = editor', 'sub': 'Bina editor ke reels'},
             'lines': [
                 ('Editor nahi hai?', 'एडिटर नहीं है?'),
                 ('*5 free tools* kaafi hain.', 'पाँच फ़्री टूल्स काफ़ी हैं।'),
             ]},
            {'label': '01 · tools', 'graphic': {'kind': 'tools', 'items': [
                {'abbr': 'Re', 'name': 'Remotion', 'what': 'graphics'},
                {'abbr': 'FF', 'name': 'FFmpeg', 'what': 'cutting'},
                {'abbr': 'Wh', 'name': 'Whisper', 'what': 'captions'},
                {'abbr': 'yt', 'name': 'yt-dlp', 'what': 'references'},
                {'abbr': 'Pw', 'name': 'Playwright', 'what': 'screenshots'},
            ]},
             'lines': [
                 ('*Remotion* se graphics,', 'रिमोशन से ग्राफ़िक्स,'),
                 ('*FFmpeg* se cutting,', 'एफ़ एफ़ एम पेग से कटिंग,'),
                 ('*Whisper* se captions,', 'व्हिस्पर से कैप्शन्स,'),
                 ('*yt-dlp* se references,', 'वाई टी डी एल पी से रेफ़रेंसेज़,'),
                 ('*Playwright* se screenshots.', 'प्लेराइट से स्क्रीनशॉट्स।'),
             ]},
            {'label': '02 · jodo', 'graphic': {'kind': 'chat', 'who': 'Claude ko prompt', 'text': 'Raw footage edit karo: dead air kaato, captions lagao, music set karo.', 'note': 'Ye reel bhi aise hi bani hai'},
             'lines': [
                 ('Aur *Claude* sabko jodta hai,', 'और क्लॉड सबको जोड़ता है,'),
                 ('ek *prompt* me.', 'एक प्रॉम्प्ट में।'),
                 ('Ye reel bhi *aise hi* bani hai.', 'ये रील भी ऐसे ही बनी है।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'TOOLS'},
             'lines': [
                 ('Comment me *TOOLS* likho,', 'कमेंट में टूल्स लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 9 ─────────────────────────────────────────────────────────────
    {
        'id': 'script-prompt',
        'title': 'Viral script ka 1 prompt',
        'sections': [
            {'label': 'script', 'graphic': {'kind': 'title', 'kicker': 'AI SCRIPT', 'big': 'Reel script ka\n*1 prompt*', 'sub': 'Hook · Steps · CTA'},
             'lines': [
                 ('Script likhne me *ghante* lagte hain?', 'स्क्रिप्ट लिखने में घंटे लगते हैं?'),
                 ('Ye *ek prompt* copy karo.', 'ये एक प्रॉम्प्ट कॉपी करो।'),
             ]},
            {'label': '01 · prompt', 'graphic': {'kind': 'chat', 'who': 'Prompt', 'text': '30 sec reel script likho: [topic]. 0 sec pe hook (sawaal ya number), phir 3 steps, end me CTA. Hinglish, chhote sentences.', 'note': '[topic] badlo, bas'},
             'lines': [
                 ('Topic do,', 'टॉपिक दो,'),
                 ('*hook* 0 second pe maango,', 'हुक ज़ीरो सेकंड पे माँगो,'),
                 ('phir *3 steps*,', 'फिर तीन स्टेप्स,'),
                 ('aur end me *CTA*.', 'और एंड में सी टी ए।'),
             ]},
            {'label': '02 · trick', 'graphic': {'kind': 'checklist', 'title': 'Pro trick', 'items': [
                {'text': 'Chhote sentences', 'ok': True},
                {'text': 'Zor se padh ke check karo', 'ok': True},
            ]},
             'lines': [
                 ('Maango: *chhote* sentences.', 'माँगो: छोटे सेंटेंसेज़।'),
                 ('Phir *zor se* padh ke check karo.', 'फिर ज़ोर से पढ़ के चेक करो।'),
             ]},
            {'label': 'prompt chahiye?', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'PROMPT'},
             'lines': [
                 ('Comment me *PROMPT* likho,', 'कमेंट में प्रॉम्प्ट लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 10 ────────────────────────────────────────────────────────────
    {
        'id': 'shorts-photos',
        'title': 'Shorts me photos',
        'sections': [
            {'label': 'naya', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE SHORTS', 'big': 'Shorts me ab\n*photos*', 'sub': 'Image posts · Carousels'},
             'lines': [
                 ('YouTube Shorts feed me ab *photos* bhi.', 'यूट्यूब शॉर्ट्स फ़ीड में अब फ़ोटोज़ भी।'),
             ]},
            {'label': '01 · kya', 'graphic': {'kind': 'cards', 'cards': [
                {'top': '1 / 3', 'title': 'Tip #1'}, {'top': '2 / 3', 'title': 'Tip #2'}, {'top': '3 / 3', 'title': 'Tip #3'},
            ], 'nextLine': 1},
             'lines': [
                 ('*Image posts* aur *carousels*', 'इमेज पोस्ट्स और कैरोसेल्स'),
                 ('ab Shorts feed me dikhte hain.', 'अब शॉर्ट्स फ़ीड में दिखते हैं।'),
             ]},
            {'label': '02 · kya daalo', 'graphic': {'kind': 'checklist', 'title': 'Kya daalo', 'items': [
                {'text': 'Tips ki list', 'ok': True},
                {'text': 'Before / After', 'ok': True},
                {'text': 'Infographic', 'ok': True},
            ]},
             'lines': [
                 ('Daalo *tips* ki list,', 'डालो टिप्स की लिस्ट,'),
                 ('*before after*,', 'बिफ़ोर आफ़्टर,'),
                 ('ya *infographic*.', 'या इन्फ़ोग्राफ़िक।'),
             ]},
            {'label': '03 · fayda', 'graphic': {'kind': 'title', 'kicker': 'TIME NAHI?', 'big': 'Video nahi?\n*Phir bhi* post', 'sub': 'Har din kuch na kuch'},
             'lines': [
                 ('Video banane ka time nahi?', 'वीडियो बनाने का टाइम नहीं?'),
                 ('Phir bhi *post* karo.', 'फिर भी पोस्ट करो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'PHOTO'},
             'lines': [
                 ('Comment me *PHOTO* likho,', 'कमेंट में फ़ोटो लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
]

# ═══════════════════════════════════════════════════════════════════
# Trending batch · 16 Dec 2026 · 5 reels, 60s+ each (see SOURCES.md)
# ═══════════════════════════════════════════════════════════════════
REELS += [
    # 11 ────────────────────────────────────────────────────────────
    {
        'id': 'meta-muse-india',
        'title': 'Meta Muse India me',
        'sections': [
            {'label': 'aaj ki khabar', 'graphic': {'kind': 'title', 'kicker': 'AAJ · 16 DEC 2026 · META', 'big': 'Meta *Muse*\nIndia me aa gaya', 'sub': 'Chatbot nahi, AI agent'},
             'lines': [
                 ('Meta ka naya AI agent *Muse*,', 'मेटा का नया एआई एजेंट, म्यूज़,'),
                 ('aaj se *India* me launch ho gaya.', 'आज से इंडिया में लॉन्च हो गया।'),
                 ('Aur ye normal *chatbot* nahi hai.', 'और ये नॉर्मल चैटबॉट नहीं है।'),
             ]},
            {'label': '01 · farak', 'graphic': {'kind': 'compare', 'left': {'label': 'Chatbot', 'value': 'Sirf baat', 'ok': False}, 'right': {'label': 'Muse · agent', 'value': 'Kaam bhi karta', 'ok': True}},
             'lines': [
                 ('Muse sirf *jawab* nahi deta.', 'म्यूज़ सिर्फ़ जवाब नहीं देता।'),
                 ('Chatbot sirf *baat* karta hai,', 'चैटबॉट सिर्फ़ बात करता है,'),
                 ('Muse aapke liye *kaam* karta hai.', 'म्यूज़ आपके लिए काम करता है।'),
                 ('Matlab aap bolo, aur wo *karke* dega.', 'मतलब आप बोलो, और वो करके देगा।'),
             ]},
            {'label': '02 · kya karega', 'graphic': {'kind': 'checklist', 'title': 'Muse *kya* karega?', 'items': [
                {'text': 'Online shopping', 'ok': True, 'line': 1},
                {'text': 'Travel booking', 'ok': True, 'line': 2},
                {'text': 'Aapki taraf se email', 'ok': True, 'line': 3},
                {'text': 'Gmail · Calendar · Instagram connect', 'ok': True, 'line': 4},
            ]},
             'lines': [
                 ('To ye kar kya sakta hai?', 'तो ये कर क्या सकता है?'),
                 ('Online *shopping* kar sakta hai,', 'ऑनलाइन शॉपिंग कर सकता है,'),
                 ('*travel* book kar sakta hai,', 'ट्रैवल बुक कर सकता है,'),
                 ('aur aapki taraf se *email* bhej sakta hai.', 'और आपकी तरफ़ से ईमेल भेज सकता है।'),
                 ('Gmail, Calendar aur *Instagram* bhi jod sakte ho.', 'जीमेल, कैलेंडर और इंस्टाग्राम भी जोड़ सकते हो।'),
             ]},
            {'label': '03 · india apps', 'graphic': {'kind': 'tools', 'items': [
                {'abbr': 'Zo', 'name': 'Zomato', 'what': 'food'},
                {'abbr': 'Sw', 'name': 'Swiggy', 'what': 'food'},
                {'abbr': 'Bl', 'name': 'Blinkit', 'what': 'grocery'},
                {'abbr': 'BB', 'name': 'BigBasket', 'what': 'grocery'},
                {'abbr': 'Pr', 'name': 'Practo', 'what': 'health'},
            ]},
             'lines': [
                 ('Khana mangwana? *Zomato*,', 'खाना मँगवाना? ज़ोमैटो,'),
                 ('ya *Swiggy*.', 'या स्विगी।'),
                 ('Grocery chahiye? *Blinkit*,', 'ग्रोसरी चाहिए? ब्लिंकिट,'),
                 ('ya *BigBasket*.', 'या बिगबास्केट।'),
                 ('Health ke liye *Practo* aur cult.fit bhi jude hain.', 'हेल्थ के लिए प्रैक्टो और कल्ट फ़िट भी जुड़े हैं।'),
             ]},
            {'label': '04 · kahan', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'ABHI', 'title': 'iPhone app'}, {'top': 'ABHI', 'title': 'WhatsApp'}, {'top': 'JALDI', 'title': 'Android'},
            ], 'nextLine': 0},
             'lines': [
                 ('Abhi ye *iPhone* app pe hai,', 'अभी ये आईफ़ोन ऐप पे है,'),
                 ('aur *WhatsApp* pe bhi chalta hai.', 'और व्हाट्सऐप पे भी चलता है।'),
                 ('*Android* jaldi aa raha hai.', 'एंड्रॉइड जल्दी आ रहा है।'),
                 ('Free plan hai, aur paid plans *bhi*.', 'फ़्री प्लान है, और पेड प्लान्स भी।'),
                 ('Paid ka price app me *check* karo.', 'पेड का प्राइस ऐप में चेक करो।'),
             ]},
            {'label': '05 · twist', 'graphic': {'kind': 'alert', 'app': 'WhatsApp policy', 'title': 'Rival AI agents bahar', 'text': 'Business platform pe dusri companies ke general AI assistants ab allowed nahi.', 'line': 1},
             'lines': [
                 ('Par ek *twist* hai.', 'पर एक ट्विस्ट है।'),
                 ('Kuch din pehle WhatsApp ne *rival* AI agents hata diye.', 'कुछ दिन पहले व्हाट्सऐप ने राइवल एआई एजेंट्स हटा दिए।'),
                 ('Aur ab wahan Meta ka *Muse* hai.', 'और अब वहाँ मेटा का म्यूज़ है।'),
                 ('Is pe *competition* ke sawaal uth rahe hain.', 'इस पे कॉम्पिटिशन के सवाल उठ रहे हैं।'),
             ]},
            {'label': '06 · privacy', 'graphic': {'kind': 'chat', 'who': 'Privacy tip', 'text': 'WhatsApp pe Muse sirf wahi dekh sakta hai jo aap uske chat me share karo.', 'note': 'OTP · bank details share mat karo'},
             'lines': [
                 ('Privacy ka kya?', 'प्राइवेसी का क्या?'),
                 ('WhatsApp pe Muse sirf wahi dekhta hai,', 'व्हाट्सऐप पे म्यूज़ सिर्फ़ वही देखता है,'),
                 ('jo aap *uske chat* me share karo.', 'जो आप उसके चैट में शेयर करो।'),
                 ('Phir bhi *OTP* aur bank details mat do.', 'फिर भी ओ टी पी और बैंक डिटेल्स मत दो।'),
                 ('Aur zaroorat ho tabhi *connect* karo.', 'और ज़रूरत हो तभी कनेक्ट करो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'MUSE'},
             'lines': [
                 ('Aap Muse *try* karoge?', 'आप म्यूज़ ट्राय करोगे?'),
                 ('Aur kaunsa kaam *pehle* karwaoge?', 'और कौनसा काम पहले करवाओगे?'),
                 ('Comment me *MUSE* likho,', 'कमेंट में म्यूज़ लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 12 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-ai-music-payout',
        'title': 'YouTube AI music payout',
        'sections': [
            {'label': 'naya rule', 'graphic': {'kind': 'title', 'kicker': '4 DEC 2026 · YOUTUBE', 'big': 'AI gaanon ki\n*kamai* kam', 'sub': 'YouTube Music · Premium'},
             'lines': [
                 ('AI se gaane bana ke *paisa* kama rahe ho?', 'एआई से गाने बना के पैसा कमा रहे हो?'),
                 ('YouTube ne *rule* badal diya.', 'यूट्यूब ने रूल बदल दिया।'),
                 ('4 December ko *announce* hua.', 'चार दिसंबर को अनाउंस हुआ।'),
             ]},
            {'label': '01 · kya badla', 'graphic': {'kind': 'compare', 'left': {'label': 'Premium · Music payout', 'value': 'Ab nahi', 'ok': False}, 'right': {'label': 'Ad revenue', 'value': 'Abhi bhi', 'ok': True}},
             'lines': [
                 ('Ads ka paisa *abhi bhi* milega.', 'ऐड्स का पैसा अभी भी मिलेगा।'),
                 ('Par *Premium* aur Music subscription ka hissa,', 'पर प्रीमियम और म्यूज़िक सब्सक्रिप्शन का हिस्सा,'),
                 ('poore AI gaanon ko *nahi* milega.', 'पूरे एआई गानों को नहीं मिलेगा।'),
                 ('Gaana platform pe *rahega*, delete nahi hoga.', 'गाना प्लेटफ़ॉर्म पे रहेगा, डिलीट नहीं होगा।'),
             ]},
            {'label': '02 · kis pe', 'graphic': {'kind': 'checklist', 'title': 'Kis gaane pe *lagega*?', 'items': [
                {'text': 'Poora AI se bana gaana', 'ok': False, 'line': 1},
                {'text': 'Insaan ki awaaz + AI beat', 'ok': True, 'line': 2},
            ]},
             'lines': [
                 ('Ab dhyan se suno.', 'अब ध्यान से सुनो।'),
                 ('Rule sirf *fully* AI gaanon pe hai.', 'रूल सिर्फ़ फ़ुली एआई गानों पे है।'),
                 ('Insaan ki awaaz, AI ka beat? Wo *partially* AI hai.', 'इंसान की आवाज़, एआई का बीट? वो पार्शियली एआई है।'),
                 ('Wo abhi bhi *eligible* hai.', 'वो अभी भी एलिजिबल है।'),
             ]},
            {'label': '03 · kyun', 'graphic': {'kind': 'title', 'kicker': 'KYUN?', 'big': 'Real artists ka\n*hissa*', 'sub': 'AI gaanon ki thok production'},
             'lines': [
                 ('YouTube ne aisa *kyun* kiya?', 'यूट्यूब ने ऐसा क्यों किया?'),
                 ('Log AI se *thok* me gaane bana rahe the.', 'लोग एआई से थोक में गाने बना रहे थे।'),
                 ('Subscription ka paisa *real* artists tak pahunche,', 'सब्सक्रिप्शन का पैसा रियल आर्टिस्ट्स तक पहुँचे,'),
                 ('yahi iska *maksad* lagta hai.', 'यही इसका मक़सद लगता है।'),
             ]},
            {'label': '04 · voice clone', 'graphic': {'kind': 'alert', 'app': 'Likeness detection', 'title': 'AI voice clone mila', 'text': 'Kisi ne artist ki singing voice copy ki hai.', 'line': 1},
             'lines': [
                 ('Saath me ek naya *tool* bhi aaya.', 'साथ में एक नया टूल भी आया।'),
                 ('Singing voice ka *clone* pakadne wala.', 'सिंगिंग वॉइस का क्लोन पकड़ने वाला।'),
                 ('Artist ki awaaz *copy* ki, to pakdi jayegi.', 'आर्टिस्ट की आवाज़ कॉपी की, तो पकड़ी जाएगी।'),
                 ('Iska rollout *shuru* ho chuka hai.', 'इसका रोलआउट शुरू हो चुका है।'),
                 ('Universal Music ne ise *meaningful* step bataya.', 'यूनिवर्सल म्यूज़िक ने इसे मीनिंगफ़ुल स्टेप बताया।'),
             ]},
            {'label': '05 · abhi clear nahi', 'graphic': {'kind': 'chat', 'who': 'Abhi clear nahi', 'text': 'Sab gaanon pe kab tak? Kaun se desh? Purane gaane? YouTube ne abhi nahi bataya.', 'note': 'Official update ka wait karo'},
             'lines': [
                 ('Kuch baatein abhi *clear* nahi hain.', 'कुछ बातें अभी क्लियर नहीं हैं।'),
                 ('Kab tak *sab* gaanon pe lagega,', 'कब तक सब गानों पे लगेगा,'),
                 ('kaun se *desh*,', 'कौन से देश,'),
                 ('aur *purane* gaanon ka kya hoga.', 'और पुराने गानों का क्या होगा।'),
             ]},
            {'label': '06 · aap kya karo', 'graphic': {'kind': 'checklist', 'title': 'Aap kya *karo*?', 'items': [
                {'text': 'Apni awaaz ya instrument jodo', 'ok': True, 'line': 1},
                {'text': 'AI ko tool banao', 'ok': True, 'line': 2},
                {'text': 'Sirf AI se bulk upload', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('To creators kya karein?', 'तो क्रिएटर्स क्या करें?'),
                 ('Apni *awaaz* ya instrument jodo.', 'अपनी आवाज़ या इंस्ट्रूमेंट जोड़ो।'),
                 ('AI ko *tool* banao, poora kaam nahi.', 'एआई को टूल बनाओ, पूरा काम नहीं।'),
                 ('Sirf AI se *bulk* upload? Ab ghaate ka sauda.', 'सिर्फ़ एआई से बल्क अपलोड? अब घाटे का सौदा।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'MUSIC'},
             'lines': [
                 ('Aap AI music banate ho?', 'आप एआई म्यूज़िक बनाते हो?'),
                 ('Ya sirf *sunte* ho?', 'या सिर्फ़ सुनते हो?'),
                 ('Comment me *MUSIC* likho,', 'कमेंट में म्यूज़िक लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 13 ────────────────────────────────────────────────────────────
    {
        'id': 'ig-edits-cloud',
        'title': 'Instagram Edits Cloud 10GB',
        'sections': [
            {'label': 'storage full?', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM EDITS · DEC 2026', 'big': '*10GB* free\ncloud storage', 'sub': 'Edits Cloud'},
             'lines': [
                 ('Phone ki *storage* full rehti hai?', 'फ़ोन की स्टोरेज फ़ुल रहती है?'),
                 ('Instagram ke Edits app me ab *10GB* free cloud.', 'इंस्टाग्राम के एडिट्स ऐप में अब दस जीबी फ़्री क्लाउड।'),
                 ('Naam hai *Edits Cloud*.', 'नाम है एडिट्स क्लाउड।'),
             ]},
            {'label': '01 · problem', 'graphic': {'kind': 'alert', 'app': 'Phone storage', 'title': 'Storage full', 'text': 'Naye video ke liye jagah nahi. Purane projects delete karo?', 'line': 1},
             'lines': [
                 ('Pehle problem *samjho*.', 'पहले प्रॉब्लम समझो।'),
                 ('Reels ke projects *bahut* jagah lete hain.', 'रील्स के प्रोजेक्ट्स बहुत जगह लेते हैं।'),
                 ('Phone full, to purane projects *delete*.', 'फ़ोन फ़ुल, तो पुराने प्रोजेक्ट्स डिलीट।'),
                 ('Aur phir wo *edit* wapas nahi milta.', 'और फिर वो एडिट वापस नहीं मिलता।'),
             ]},
            {'label': '02 · naya', 'graphic': {'kind': 'number', 'label': 'FREE CLOUD · EDITS APP', 'from': '0 GB', 'to': '10 GB', 'badge': 'FREE', 'switchLine': 1},
             'lines': [
                 ('Ab Edits me *cloud* aa gaya hai.', 'अब एडिट्स में क्लाउड आ गया है।'),
                 ('Har user ko *10GB* free.', 'हर यूज़र को दस जीबी फ़्री।'),
                 ('iPhone aur *Android* dono pe.', 'आईफ़ोन और एंड्रॉइड दोनों पे।'),
             ]},
            {'label': '03 · kaise', 'graphic': {'kind': 'phone', 'title': 'Edits · project', 'rows': ['Duplicate', 'Export', 'Sync to cloud'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('Edits app kholo, apne *project* pe jao.', 'एडिट्स ऐप खोलो, अपने प्रोजेक्ट पे जाओ।'),
                 ('Project ko *cloud* me sync karo.', 'प्रोजेक्ट को क्लाउड में सिंक करो।'),
                 ('Kaunsa project jaaye, *aap* chuno.', 'कौनसा प्रोजेक्ट जाए, आप चुनो।'),
                 ('Sab kuch *automatic* nahi jaata.', 'सब कुछ ऑटोमैटिक नहीं जाता।'),
                 ('Phone se hatao, cloud me *safe*.', 'फ़ोन से हटाओ, क्लाउड में सेफ़।'),
             ]},
            {'label': '04 · plans', 'graphic': {'kind': 'table', 'head': ['', 'Free', 'Edits Plus'], 'rows': [
                ['Cloud storage', '10 GB', '200 GB'],
                ['Price / mahina', '$0', '$4.99'],
                ['AI feature limits', 'Normal', 'Zyada'],
            ], 'rowLines': [0, 2, 3]},
             'lines': [
                 ('Free me *10GB*.', 'फ़्री में दस जीबी।'),
                 ('Zyada chahiye? *Edits Plus* me 200GB.', 'ज़्यादा चाहिए? एडिट्स प्लस में दो सौ जीबी।'),
                 ('Price *4.99 dollar* mahina.', 'प्राइस चार पॉइंट नौ नौ डॉलर महीना।'),
                 ('Saath me AI features ki *limit* bhi zyada.', 'साथ में एआई फ़ीचर्स की लिमिट भी ज़्यादा।'),
                 ('India ka price app me *check* karo.', 'इंडिया का प्राइस ऐप में चेक करो।'),
             ]},
            {'label': '05 · limits', 'graphic': {'kind': 'checklist', 'title': 'Abhi ki *limits*', 'items': [
                {'text': 'iPhone ↔ Android transfer', 'ok': False, 'line': 1},
                {'text': 'Desktop version', 'ok': False, 'line': 2},
                {'text': 'Nahi dikha? App update karo', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('Kuch *limits* bhi hain.', 'कुछ लिमिट्स भी हैं।'),
                 ('iPhone se Android pe project *nahi* jaata.', 'आईफ़ोन से एंड्रॉइड पे प्रोजेक्ट नहीं जाता।'),
                 ('*Desktop* version abhi aana baaki hai.', 'डेस्कटॉप वर्ज़न अभी आना बाक़ी है।'),
                 ('Aur rollout *dheere* dheere ho raha hai.', 'और रोलआउट धीरे धीरे हो रहा है।'),
             ]},
            {'label': '06 · workflow', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'STEP 1', 'title': 'Shoot'}, {'top': 'STEP 2', 'title': 'Edits me cut'}, {'top': 'STEP 3', 'title': 'Cloud sync'},
            ], 'nextLine': 1},
             'lines': [
                 ('Mera *workflow* suno.', 'मेरा वर्कफ़्लो सुनो।'),
                 ('Shoot karo, Edits me *cut* karo,', 'शूट करो, एडिट्स में कट करो,'),
                 ('post ke baad project *cloud* me daalo.', 'पोस्ट के बाद प्रोजेक्ट क्लाउड में डालो।'),
                 ('Phone *khali*, edit safe.', 'फ़ोन ख़ाली, एडिट सेफ़।'),
                 ('Aur purana edit *kabhi bhi* wapas.', 'और पुराना एडिट कभी भी वापस।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'CLOUD'},
             'lines': [
                 ('Aapke phone me kitni *storage* bachi hai?', 'आपके फ़ोन में कितनी स्टोरेज बची है?'),
                 ('Ya roz kuch *delete* karte ho?', 'या रोज़ कुछ डिलीट करते हो?'),
                 ('Comment me *CLOUD* likho,', 'कमेंट में क्लाउड लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 14 ────────────────────────────────────────────────────────────
    {
        'id': 'ig-story-edit',
        'title': 'Instagram Story edit',
        'sections': [
            {'label': 'typo?', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM STORIES', 'big': 'Story me *typo*?\nAb edit karo', 'sub': '15 minute ka window'},
             'lines': [
                 ('Story post ki, aur *typo* reh gaya?', 'स्टोरी पोस्ट की, और टाइपो रह गया?'),
                 ('Ab *delete* karne ki zarurat nahi.', 'अब डिलीट करने की ज़रूरत नहीं।'),
                 ('Instagram Story ab post ke baad *edit* hoti hai.', 'इंस्टाग्राम स्टोरी अब पोस्ट के बाद एडिट होती है।'),
                 ('Creators ke liye ye *bahut* kaam ka update hai.', 'क्रिएटर्स के लिए ये बहुत काम का अपडेट है।'),
             ]},
            {'label': '01 · window', 'graphic': {'kind': 'number', 'label': 'EDIT WINDOW · post ke baad', 'from': '0 min', 'to': '15 min', 'badge': 'NEW', 'switchLine': 1},
             'lines': [
                 ('Pehle koi option *nahi* tha.', 'पहले कोई ऑप्शन नहीं था।'),
                 ('Ab post ke baad *15 minute* tak edit kar sakte ho.', 'अब पोस्ट के बाद पंद्रह मिनट तक एडिट कर सकते हो।'),
                 ('15 minute ke baad, *lock*.', 'पंद्रह मिनट के बाद, लॉक।'),
                 ('Instagram head *Adam Mosseri* ne announce kiya.', 'इंस्टाग्राम हेड एडम मोसेरी ने अनाउंस किया।'),
             ]},
            {'label': '02 · kya badlega', 'graphic': {'kind': 'checklist', 'title': 'Kya *edit* hoga?', 'items': [
                {'text': 'Text', 'ok': True, 'line': 1},
                {'text': 'Music', 'ok': True, 'line': 2},
                {'text': 'Stickers · drawings', 'ok': True, 'line': 3},
                {'text': 'Photo ya video badalna', 'ok': False, 'line': 4},
            ]},
             'lines': [
                 ('Kya kya badal sakte ho?', 'क्या क्या बदल सकते हो?'),
                 ('Story ka *text*,', 'स्टोरी का टेक्स्ट,'),
                 ('uska *music*,', 'उसका म्यूज़िक,'),
                 ('stickers aur *drawings*.', 'स्टिकर्स और ड्रॉइंग्स।'),
                 ('Par photo ya video *swap* nahi hoga.', 'पर फ़ोटो या वीडियो स्वैप नहीं होगा।'),
             ]},
            {'label': '03 · kaise', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'STEP 1', 'title': 'Story kholo'}, {'top': 'STEP 2', 'title': '··· → Edit story'}, {'top': 'STEP 3', 'title': 'Save'},
            ], 'nextLine': 1},
             'lines': [
                 ('Kaise karna hai?', 'कैसे करना है?'),
                 ('Apni story kholo, neeche *three dots*.', 'अपनी स्टोरी खोलो, नीचे थ्री डॉट्स।'),
                 ('*Edit story* pe tap karo.', 'एडिट स्टोरी पे टैप करो।'),
                 ('Badlav karo, aur *save*.', 'बदलाव करो, और सेव।'),
                 ('Bas *15 minute* ke andar.', 'बस पंद्रह मिनट के अंदर।'),
             ]},
            {'label': '04 · fayda', 'graphic': {'kind': 'compare', 'left': {'label': 'Delete + repost', 'value': 'Views zero', 'ok': False}, 'right': {'label': 'Edit story', 'value': 'Views safe', 'ok': True}},
             'lines': [
                 ('Sabse bada *fayda*?', 'सबसे बड़ा फ़ायदा?'),
                 ('Delete karke repost kiya, to views *zero* se shuru.', 'डिलीट करके रिपोस्ट किया, तो व्यूज़ ज़ीरो से शुरू।'),
                 ('Edit karo, to views, likes, replies *safe*.', 'एडिट करो, तो व्यूज़, लाइक्स, रिप्लाइज़ सेफ़।'),
                 ('Isliye ab *delete* mat karo, edit karo.', 'इसलिए अब डिलीट मत करो, एडिट करो।'),
             ]},
            {'label': '05 · dhyan do', 'graphic': {'kind': 'alert', 'app': 'Edited label', 'title': 'Edited', 'text': 'Viewers ko dikhega ki story edit hui hai.', 'line': 1},
             'lines': [
                 ('Ek baat *dhyan* rakho.', 'एक बात ध्यान रखो।'),
                 ('Edit ki hui story pe *Edited* label lagega.', 'एडिट की हुई स्टोरी पे एडिटेड लेबल लगेगा।'),
                 ('Option nahi dikh raha? App *update* karo.', 'ऑप्शन नहीं दिख रहा? ऐप अपडेट करो।'),
                 ('Rollout *dheere* dheere aa raha hai.', 'रोलआउट धीरे धीरे आ रहा है।'),
             ]},
            {'label': '06 · tip', 'graphic': {'kind': 'chat', 'who': 'Pro tip', 'text': 'Post karte hi apni story ek baar khud dekho: spelling, link, sticker.', 'note': '15 min ke andar fix'},
             'lines': [
                 ('Meri ek *tip*.', 'मेरी एक टिप।'),
                 ('Post karte hi ek baar *khud* check karo.', 'पोस्ट करते ही एक बार ख़ुद चेक करो।'),
                 ('Spelling, link, *sticker*.', 'स्पेलिंग, लिंक, स्टिकर।'),
                 ('Brand ke liye ye *sabse* zaroori hai.', 'ब्रांड के लिए ये सबसे ज़रूरी है।'),
                 ('Galti mili? *15 minute* ke andar fix.', 'ग़लती मिली? पंद्रह मिनट के अंदर फ़िक्स।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'EDIT'},
             'lines': [
                 ('Ye feature kaisa laga?', 'ये फ़ीचर कैसा लगा?'),
                 ('Aapse kitni baar *typo* hua hai?', 'आपसे कितनी बार टाइपो हुआ है?'),
                 ('Comment me *EDIT* likho,', 'कमेंट में एडिट लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 15 ────────────────────────────────────────────────────────────
    {
        'id': 'ig-90-min-video',
        'title': 'Instagram 90 minute videos',
        'sections': [
            {'label': '90 minute?', 'graphic': {'kind': 'title', 'kicker': 'INSTAGRAM · TEST', 'big': 'Instagram pe\n*90 minute* video', 'sub': 'Naam: Features'},
             'lines': [
                 ('Instagram pe ab *90 minute* ki video?', 'इंस्टाग्राम पे अब नब्बे मिनट की वीडियो?'),
                 ('Haan, iska test *chal* raha hai.', 'हाँ, इसका टेस्ट चल रहा है।'),
                 ('Is format ka naam hai *Features*.', 'इस फ़ॉर्मेट का नाम है फ़ीचर्स।'),
             ]},
            {'label': '01 · lambi video', 'graphic': {'kind': 'number', 'label': 'VIDEO LENGTH · test', 'from': 'Reel', 'to': '90 min', 'badge': 'HORIZONTAL', 'switchLine': 1},
             'lines': [
                 ('Ye *horizontal* video hai, YouTube jaisi.', 'ये हॉरिज़ॉन्टल वीडियो है, यूट्यूब जैसी।'),
                 ('Ek video *90 minute* tak.', 'एक वीडियो नब्बे मिनट तक।'),
                 ('Podcast, interview, *poori* film jaisa content.', 'पॉडकास्ट, इंटरव्यू, पूरी फ़िल्म जैसा कंटेंट।'),
                 ('Final limit abhi *tay* nahi hai.', 'फ़ाइनल लिमिट अभी तय नहीं है।'),
             ]},
            {'label': '02 · kahan', 'graphic': {'kind': 'checklist', 'title': 'Test *kahan* chal raha?', 'items': [
                {'text': 'Brazil', 'ok': True, 'line': 0},
                {'text': 'US · select creators', 'ok': True, 'line': 1},
                {'text': 'India · abhi date nahi', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Test pehle *Brazil* me shuru hua,', 'टेस्ट पहले ब्राज़ील में शुरू हुआ,'),
                 ('phir US ke *kuch* creators ke saath.', 'फिर यूएस के कुछ क्रिएटर्स के साथ।'),
                 ('India ke liye abhi koi *date* nahi.', 'इंडिया के लिए अभी कोई डेट नहीं।'),
                 ('US me ise *hazaaron* creators tak le jaane ka plan hai.', 'यूएस में इसे हज़ारों क्रिएटर्स तक ले जाने का प्लान है।'),
             ]},
            {'label': '03 · kya naya', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'FEED', 'title': 'Feed + Explore'}, {'top': 'TV', 'title': 'TV pe dekho'}, {'top': '8 REELS', 'title': 'Clips as Reels'},
            ], 'nextLine': 0},
             'lines': [
                 ('Ye videos *feed* aur Explore me dikhengi.', 'ये वीडियोज़ फ़ीड और एक्सप्लोर में दिखेंगी।'),
                 ('Viewers inhe *TV* pe bhi bhej sakte hain.', 'व्यूअर्स इन्हें टीवी पे भी भेज सकते हैं।'),
                 ('Aur ek video se *8 reels* tak jod sakte ho.', 'और एक वीडियो से आठ रील्स तक जोड़ सकते हो।'),
                 ('Iska naam hai *Clips as Reels*.', 'इसका नाम है क्लिप्स ऐज़ रील्स।'),
             ]},
            {'label': '04 · paisa', 'graphic': {'kind': 'compare', 'left': {'label': 'Instagram Features', 'value': 'Ad share abhi nahi', 'ok': False}, 'right': {'label': 'YouTube', 'value': '55% ad share', 'ok': True}},
             'lines': [
                 ('Ab sabse bada *sawaal*, paisa?', 'अब सबसे बड़ा सवाल, पैसा?'),
                 ('Instagram abhi *ad revenue* share nahi kar raha.', 'इंस्टाग्राम अभी ऐड रेवेन्यू शेयर नहीं कर रहा।'),
                 ('YouTube creators ko *55%* deta hai.', 'यूट्यूब क्रिएटर्स को पचपन परसेंट देता है।'),
                 ('Par Instagram ne aage ke liye *mana* nahi kiya.', 'पर इंस्टाग्राम ने आगे के लिए मना नहीं किया।'),
             ]},
            {'label': '05 · kyun', 'graphic': {'kind': 'title', 'kicker': 'KYUN?', 'big': 'Seedhi *YouTube*\nse takkar', 'sub': 'Phone se TV tak'},
             'lines': [
                 ('Ye move *kyun*?', 'ये मूव क्यों?'),
                 ('Instagram chahta hai viewers *YouTube* pe na jaayein.', 'इंस्टाग्राम चाहता है व्यूअर्स यूट्यूब पे न जाएँ।'),
                 ('Aur ab *TV* pe bhi seedhi takkar hai.', 'और अब टीवी पे भी सीधी टक्कर है।'),
             ]},
            {'label': '06 · strategy', 'graphic': {'kind': 'chat', 'who': 'Creator strategy', 'text': 'Long video YouTube pe rakho. Instagram pe uske best clips reels banao.', 'note': 'Videos exclusive nahi · dono jagah daalo'},
             'lines': [
                 ('To aap kya karo?', 'तो आप क्या करो?'),
                 ('Long video ka *main* ghar abhi YouTube hai.', 'लॉन्ग वीडियो का मेन घर अभी यूट्यूब है।'),
                 ('Instagram pe uske best *clips* daalo.', 'इंस्टाग्राम पे उसके बेस्ट क्लिप्स डालो।'),
                 ('Videos *exclusive* nahi hain, dono jagah chal sakti hain.', 'वीडियोज़ एक्सक्लूसिव नहीं हैं, दोनों जगह चल सकती हैं।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'LONG'},
             'lines': [
                 ('Instagram pe lambi video *dekhoge*?', 'इंस्टाग्राम पे लंबी वीडियो देखोगे?'),
                 ('Ya YouTube hi *best* hai?', 'या यूट्यूब ही बेस्ट है?'),
                 ('Comment me *LONG* likho,', 'कमेंट में लॉन्ग लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
]

# ═══════════════════════════════════════════════════════════════════
# Trending batch 2 · 16 Dec 2026 · 5 reels, 60s+ each (see SOURCES.md)
# ═══════════════════════════════════════════════════════════════════
REELS += [
    # 16 ────────────────────────────────────────────────────────────
    {
        'id': 'upi-sms-500',
        'title': 'UPI SMS alert ₹500 rule',
        'sections': [
            {'label': 'alert', 'graphic': {'kind': 'title', 'kicker': '1 JAN 2027 SE · HDFC BANK', 'big': '₹500 tak UPI?\n*SMS nahi* aayega', 'sub': 'Email alert chalu rahega'},
             'lines': [
                 ('UPI se chhota payment karte ho?', 'यूपीआई से छोटा पेमेंट करते हो?'),
                 ('1 January se *SMS* aana band ho sakta hai.', 'एक जनवरी से एसएमएस आना बंद हो सकता है।'),
                 ('Ye change *HDFC Bank* ne confirm kiya hai.', 'ये चेंज एचडीएफ़सी बैंक ने कन्फ़र्म किया है।'),
             ]},
            {'label': '01 · kya badla', 'graphic': {'kind': 'table', 'head': ['UPI payment', 'Abhi', '1 Jan 2027 se'], 'rows': [
                ['₹500 ya kam · SMS', 'Haan', 'Nahi'],
                ['₹500 se zyada · SMS', 'Haan', 'Haan'],
                ['Email alert', 'Haan', 'Haan'],
            ], 'rowLines': [0, 1, 2]},
             'lines': [
                 ('*₹500* ya usse kam ke UPI payment pe,', 'पाँच सौ रुपये या उससे कम के यूपीआई पेमेंट पे,'),
                 ('HDFC ab *SMS* nahi bhejega.', 'एचडीएफ़सी अब एसएमएस नहीं भेजेगा।'),
                 ('₹500 se zyada pe SMS *aata* rahega.', 'पाँच सौ से ज़्यादा पे एसएमएस आता रहेगा।'),
                 ('Aur *email* alert har payment pe milega.', 'और ईमेल अलर्ट हर पेमेंट पे मिलेगा।'),
             ]},
            {'label': '02 · RBI rule', 'graphic': {'kind': 'compare', 'left': {'label': '₹500 ya kam', 'value': 'Bank ki marzi', 'ok': False}, 'right': {'label': '₹500 se zyada', 'value': 'SMS zaroori', 'ok': True}},
             'lines': [
                 ('Ye sab *RBI* ke naye rule se hua.', 'ये सब आरबीआई के नए रूल से हुआ।'),
                 ('₹500 se upar ke payment pe SMS *zaroori* hai.', 'पाँच सौ से ऊपर के पेमेंट पे एसएमएस ज़रूरी है।'),
                 ('Usse kam pe, bank ki *marzi*.', 'उससे कम पे, बैंक की मर्ज़ी।'),
                 ('Ye rule RBI ne *June 2026* me nikala tha.', 'ये रूल आरबीआई ने जून दो हज़ार छब्बीस में निकाला था।'),
                 ('Yaani dusre banks bhi aisa *kar* sakte hain.', 'यानी दूसरे बैंक्स भी ऐसा कर सकते हैं।'),
             ]},
            {'label': '03 · risk', 'graphic': {'kind': 'alert', 'app': 'Fraud alert', 'title': '₹499 debit hua', 'text': 'SMS nahi aaya, to aapko pata bhi nahi chalega.', 'line': 1},
             'lines': [
                 ('Dikkat kya hai?', 'दिक्कत क्या है?'),
                 ('Chhote fraud payment ka *pata* hi nahi chalega.', 'छोटे फ़्रॉड पेमेंट का पता ही नहीं चलेगा।'),
                 ('Scammer chhoti *chhoti* amount kaat sakte hain.', 'स्कैमर छोटी छोटी अमाउंट काट सकते हैं।'),
                 ('Isliye *khud* nazar rakhni padegi.', 'इसलिए ख़ुद नज़र रखनी पड़ेगी।'),
             ]},
            {'label': '04 · ye karo', 'graphic': {'kind': 'checklist', 'title': 'Abhi ye *karo*', 'items': [
                {'text': 'Bank app notifications ON', 'ok': True, 'line': 1},
                {'text': 'Email alerts check karo', 'ok': True, 'line': 2},
                {'text': 'Har hafte transaction history', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('To ab kya karein?', 'तो अब क्या करें?'),
                 ('Bank app ki *notifications* on karo.', 'बैंक ऐप की नोटिफ़िकेशन्स ऑन करो।'),
                 ('Sirf *SMS* ke bharose mat raho.', 'सिर्फ़ एसएमएस के भरोसे मत रहो।'),
                 ('Email me bank ke *alerts* dekhte raho.', 'ईमेल में बैंक के अलर्ट्स देखते रहो।'),
                 ('Aur har hafte *transaction history* check karo.', 'और हर हफ़्ते ट्रांज़ैक्शन हिस्ट्री चेक करो।'),
             ]},
            {'label': '05 · kabhi nahi', 'graphic': {'kind': 'checklist', 'title': 'Kabhi *share* mat karo', 'items': [
                {'text': 'UPI PIN', 'ok': False, 'line': 1},
                {'text': 'OTP', 'ok': False, 'line': 2},
                {'text': 'Anjaan QR code scan', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Aur ek baat *yaad* rakho.', 'और एक बात याद रखो।'),
                 ('Bank kabhi aapka *UPI PIN* nahi maangta.', 'बैंक कभी आपका यूपीआई पिन नहीं माँगता।'),
                 ('Na hi *OTP*.', 'न ही ओ टी पी।'),
                 ('Anjaan *QR code* scan mat karo.', 'अनजान क्यूआर कोड स्कैन मत करो।'),
             ]},
            {'label': '06 · share karo', 'graphic': {'kind': 'chat', 'who': 'Family group', 'text': '1 Jan se ₹500 tak ke UPI payment ka SMS nahi aayega. Bank app notification ON kar lo.', 'note': 'Ye message forward karo'},
             'lines': [
                 ('Ye baat ghar walon ko *zaroor* batao.', 'ये बात घर वालों को ज़रूर बताओ।'),
                 ('Khaas kar *mummy papa* ko,', 'ख़ास कर मम्मी पापा को,'),
                 ('jo sirf SMS *dekhte* hain.', 'जो सिर्फ़ एसएमएस देखते हैं।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'UPI'},
             'lines': [
                 ('Aapka bank kaunsa hai?', 'आपका बैंक कौनसा है?'),
                 ('Usne aapko *message* bheja?', 'उसने आपको मैसेज भेजा?'),
                 ('Comment me *UPI* likho,', 'कमेंट में यूपीआई लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 17 ────────────────────────────────────────────────────────────
    {
        'id': 'canva-yt-shorts',
        'title': 'Canva + YouTube Shorts',
        'sections': [
            {'label': 'aaj ki khabar', 'graphic': {'kind': 'title', 'kicker': 'AAJ · CANVA × YOUTUBE', 'big': 'Canva se seedha\n*Shorts* pe', 'sub': '20,000+ templates'},
             'lines': [
                 ('Canva aur *YouTube Shorts* ki partnership ho gayi.', 'कैनवा और यूट्यूब शॉर्ट्स की पार्टनरशिप हो गई।'),
                 ('Ye announcement *aaj* hi hua hai.', 'ये अनाउंसमेंट आज ही हुआ है।'),
                 ('Shorts banana ab aur *aasaan*.', 'शॉर्ट्स बनाना अब और आसान।'),
                 ('Teen bade *features* aaye hain.', 'तीन बड़े फ़ीचर्स आए हैं।'),
             ]},
            {'label': '01 · templates', 'graphic': {'kind': 'number', 'label': 'SHORTS-READY VIDEO TEMPLATES', 'from': '0', 'to': '20,000+', 'badge': 'CANVA', 'switchLine': 1},
             'lines': [
                 ('Pehla, *templates*.', 'पहला, टेम्पलेट्स।'),
                 ('Canva me *20,000* se zyada Shorts templates.', 'कैनवा में बीस हज़ार से ज़्यादा शॉर्ट्स टेम्पलेट्स।'),
                 ('Sab *vertical*, Shorts ke size me.', 'सब वर्टिकल, शॉर्ट्स के साइज़ में।'),
                 ('Template chuno, text aur photo *badlo*.', 'टेम्पलेट चुनो, टेक्स्ट और फ़ोटो बदलो।'),
                 ('Aur Short *minuton* me ready.', 'और शॉर्ट मिनटों में रेडी।'),
             ]},
            {'label': '02 · publish', 'graphic': {'kind': 'phone', 'title': 'Canva · share', 'rows': ['Download', 'Copy link', 'Publish to Shorts'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('Dusra, *direct publish*.', 'दूसरा, डायरेक्ट पब्लिश।'),
                 ('Canva me *Publish to YouTube Shorts* dabao.', 'कैनवा में पब्लिश टू यूट्यूब शॉर्ट्स दबाओ।'),
                 ('Download karke dobara *upload* ki zarurat nahi.', 'डाउनलोड करके दोबारा अपलोड की ज़रूरत नहीं।'),
                 ('Ek *click* me Short live.', 'एक क्लिक में शॉर्ट लाइव।'),
             ]},
            {'label': '03 · edit in canva', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'SHORT DEKHA', 'title': 'Pasand aaya'}, {'top': 'TAP', 'title': 'Edit in Canva'}, {'top': 'APNA', 'title': 'Naya version'},
            ], 'nextLine': 1},
             'lines': [
                 ('Teesra, *Edit in Canva* button.', 'तीसरा, एडिट इन कैनवा बटन।'),
                 ('Kuch Shorts pe ye button *dikhega*.', 'कुछ शॉर्ट्स पे ये बटन दिखेगा।'),
                 ('Tap karo, wahi template Canva me *khulega*.', 'टैप करो, वही टेम्पलेट कैनवा में खुलेगा।'),
                 ('Aur aap apna *version* bana sakte ho.', 'और आप अपना वर्ज़न बना सकते हो।'),
             ]},
            {'label': '04 · dhyan do', 'graphic': {'kind': 'checklist', 'title': 'Button *kab* dikhega?', 'items': [
                {'text': 'Free Canva template se bana Short', 'ok': True, 'line': 1},
                {'text': 'Har Short pe nahi', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Par dhyan do.', 'पर ध्यान दो।'),
                 ('Ye button sirf *free* Canva template wale Shorts pe hai.', 'ये बटन सिर्फ़ फ़्री कैनवा टेम्पलेट वाले शॉर्ट्स पे है।'),
                 ('Har Short pe *nahi* aayega.', 'हर शॉर्ट पे नहीं आएगा।'),
             ]},
            {'label': '05 · dream lab', 'graphic': {'kind': 'title', 'kicker': 'BONUS · CANVA', 'big': '*Dream Lab*\nAI video bhi', 'sub': 'Free, Pro aur Business me'},
             'lines': [
                 ('Aur ek *bonus*.', 'और एक बोनस।'),
                 ('Canva ne *Dream Lab* dobara launch kiya.', 'कैनवा ने ड्रीम लैब दोबारा लॉन्च किया।'),
                 ('Ab isme AI se *video* bhi ban sakti hai.', 'अब इसमें एआई से वीडियो भी बन सकती है।'),
                 ('Free, Pro aur *Business*, sab users ke liye.', 'फ़्री, प्रो और बिज़नेस, सब यूज़र्स के लिए।'),
                 ('Canva web pe *More* menu me milega.', 'कैनवा वेब पे मोर मेनू में मिलेगा।'),
             ]},
            {'label': '06 · tip', 'graphic': {'kind': 'chat', 'who': 'Creator tip', 'text': 'Template lo, apna face aur awaaz jodo. Sirf template copy kiya to sab ek jaise dikhenge.', 'note': 'Template = start, copy nahi'},
             'lines': [
                 ('Meri *tip*.', 'मेरी टिप।'),
                 ('Template sirf *shuruaat* hai.', 'टेम्पलेट सिर्फ़ शुरुआत है।'),
                 ('Usme apna *face* aur awaaz jodo.', 'उसमें अपना फ़ेस और आवाज़ जोड़ो।'),
                 ('Warna sabke Shorts *ek jaise* dikhenge.', 'वरना सबके शॉर्ट्स एक जैसे दिखेंगे।'),
                 ('Aur pehle *2 second* me hook rakho.', 'और पहले दो सेकंड में हुक रखो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'CANVA'},
             'lines': [
                 ('Aap Canva use karte ho?', 'आप कैनवा यूज़ करते हो?'),
                 ('Ya koi aur *app*?', 'या कोई और ऐप?'),
                 ('Comment me *CANVA* likho,', 'कमेंट में कैनवा लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 18 ────────────────────────────────────────────────────────────
    {
        'id': 'gemini-mac-free',
        'title': 'Gemini computer use free',
        'sections': [
            {'label': 'free!', 'graphic': {'kind': 'title', 'kicker': '15 DEC 2026 · GOOGLE', 'big': 'Gemini chalayega\naapka *Mac*', 'sub': 'Computer use · ab free'},
             'lines': [
                 ('Mac use karte ho?', 'मैक यूज़ करते हो?'),
                 ('Google Gemini ab aapka *computer* chala sakta hai.', 'गूगल जेमिनी अब आपका कंप्यूटर चला सकता है।'),
                 ('Aur ab ye *free* hai.', 'और अब ये फ़्री है।'),
                 ('15 December ko Google ne *announce* kiya.', 'पंद्रह दिसंबर को गूगल ने अनाउंस किया।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'chat', 'who': 'Gemini ko bolo', 'text': 'Meri Downloads folder ki saari PDF ek naye folder me daal do.', 'note': 'Gemini khud click aur type karega'},
             'lines': [
                 ('Computer use matlab kya?', 'कंप्यूटर यूज़ मतलब क्या?'),
                 ('Aap kaam *bolo*,', 'आप काम बोलो,'),
                 ('aur Gemini khud *click* aur type karke karega.', 'और जेमिनी ख़ुद क्लिक और टाइप करके करेगा।'),
                 ('Jaise koi *assistant* aapka laptop chala raha ho.', 'जैसे कोई असिस्टेंट आपका लैपटॉप चला रहा हो।'),
                 ('Jaise, Downloads ki saari *PDF* ek folder me daal do.', 'जैसे, डाउनलोड्स की सारी पीडीएफ़ एक फ़ोल्डर में डाल दो।'),
             ]},
            {'label': '02 · free kahan', 'graphic': {'kind': 'checklist', 'title': 'Free *kahan* hai?', 'items': [
                {'text': 'India', 'ok': True, 'line': 1},
                {'text': 'US · Japan · South Korea', 'ok': True, 'line': 2},
                {'text': 'Europe · UK', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Achhi khabar, *India* list me hai.', 'अच्छी ख़बर, इंडिया लिस्ट में है।'),
                 ('India, US, Japan aur *South Korea*.', 'इंडिया, यूएस, जापान और साउथ कोरिया।'),
                 ('Pehle ye sirf *paid* plans me tha.', 'पहले ये सिर्फ़ पेड प्लान्स में था।'),
                 ('Europe aur UK abhi *bahar* hain.', 'यूरोप और यूके अभी बाहर हैं।'),
             ]},
            {'label': '03 · shartein', 'graphic': {'kind': 'checklist', 'title': 'Kya *chahiye*?', 'items': [
                {'text': 'Personal Google account', 'ok': True, 'line': 1},
                {'text': 'Umar 18+', 'ok': True, 'line': 2},
                {'text': 'Language: English', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('Kuch *shartein* hain.', 'कुछ शर्तें हैं।'),
                 ('*Personal* Google account chahiye,', 'पर्सनल गूगल अकाउंट चाहिए,'),
                 ('umar *18* se zyada,', 'उम्र अठारह से ज़्यादा,'),
                 ('aur abhi sirf *English* me.', 'और अभी सिर्फ़ इंग्लिश में।'),
                 ('Mac par Gemini app *update* rakho.', 'मैक पर जेमिनी ऐप अपडेट रखो।'),
             ]},
            {'label': '04 · catch', 'graphic': {'kind': 'compare', 'left': {'label': 'Apple apps connect', 'value': 'Abhi sirf US', 'ok': False}, 'right': {'label': 'Computer use', 'value': 'India me free', 'ok': True}},
             'lines': [
                 ('Ek *catch* bhi hai.', 'एक कैच भी है।'),
                 ('Mail, Notes, Messages jaise Apple apps se *connection*,', 'मेल, नोट्स, मैसेजेज़ जैसे ऐपल ऐप्स से कनेक्शन,'),
                 ('abhi sirf *US* me hai.', 'अभी सिर्फ़ यूएस में है।'),
                 ('India me computer use milega, Apple apps ka *connection* nahi.', 'इंडिया में कंप्यूटर यूज़ मिलेगा, ऐपल ऐप्स का कनेक्शन नहीं।'),
             ]},
            {'label': '05 · ideas', 'graphic': {'kind': 'tools', 'items': [
                {'abbr': '📁', 'name': 'Files', 'what': 'arrange'},
                {'abbr': '📊', 'name': 'Sheets', 'what': 'data bharo'},
                {'abbr': '🔎', 'name': 'Research', 'what': 'tabs kholo'},
            ]},
             'lines': [
                 ('Kis kaam me lo?', 'किस काम में लो?'),
                 ('*Files* arrange karwao,', 'फ़ाइल्स अरेंज करवाओ,'),
                 ('sheet me *data* bharwao,', 'शीट में डेटा भरवाओ,'),
                 ('ya *research* ke tabs khulwao.', 'या रिसर्च के टैब्स खुलवाओ।'),
                 ('Bas kaam *saaf* shabdon me batao.', 'बस काम साफ़ शब्दों में बताओ।'),
             ]},
            {'label': '06 · safety', 'graphic': {'kind': 'alert', 'app': 'Safety', 'title': 'Payment pe khud check', 'text': 'Password, payment aur delete jaise kaam khud confirm karo.', 'line': 1},
             'lines': [
                 ('Par *samajhdari* se.', 'पर समझदारी से।'),
                 ('Password, payment ya *delete* wale kaam,', 'पासवर्ड, पेमेंट या डिलीट वाले काम,'),
                 ('hamesha *khud* check karo.', 'हमेशा ख़ुद चेक करो।'),
                 ('AI *galti* bhi kar sakta hai.', 'एआई ग़लती भी कर सकता है।'),
                 ('Kaam ke baad ek baar *dekh* lo.', 'काम के बाद एक बार देख लो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'GEMINI'},
             'lines': [
                 ('Aap Gemini se kya *karwaoge*?', 'आप जेमिनी से क्या करवाओगे?'),
                 ('Ya khud hi *click* karoge?', 'या ख़ुद ही क्लिक करोगे?'),
                 ('Comment me *GEMINI* likho,', 'कमेंट में जेमिनी लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 19 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-long-to-shorts',
        'title': 'YouTube Studio: long video se Shorts',
        'sections': [
            {'label': 'hack', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE STUDIO', 'big': 'Ek video se\n*kai Shorts*', 'sub': 'Bina naya shoot kiye'},
             'lines': [
                 ('Har din naya *Short* shoot karna mushkil hai?', 'हर दिन नया शॉर्ट शूट करना मुश्किल है?'),
                 ('Apni *purani* long videos use karo.', 'अपनी पुरानी लॉन्ग वीडियोज़ यूज़ करो।'),
                 ('YouTube Studio khud *Shorts* bana deta hai.', 'यूट्यूब स्टूडियो ख़ुद शॉर्ट्स बना देता है।'),
                 ('Ek long video se *kai* Shorts.', 'एक लॉन्ग वीडियो से कई शॉर्ट्स।'),
             ]},
            {'label': '01 · kahan', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'STEP 1', 'title': 'Content → video'}, {'top': 'STEP 2', 'title': 'Clips and Shorts'}, {'top': 'STEP 3', 'title': 'Create → Short'},
            ], 'nextLine': 1},
             'lines': [
                 ('Computer pe *YouTube Studio* kholo.', 'कंप्यूटर पे यूट्यूब स्टूडियो खोलो।'),
                 ('Content me apni *long video* chuno.', 'कंटेंट में अपनी लॉन्ग वीडियो चुनो।'),
                 ('*Clips and Shorts* pe jao.', 'क्लिप्स ऐंड शॉर्ट्स पे जाओ।'),
                 ('Phir *Create*, aur Short chuno.', 'फिर क्रिएट, और शॉर्ट चुनो।'),
             ]},
            {'label': '02 · hissa chuno', 'graphic': {'kind': 'chat', 'who': 'Transcript', 'text': '[02:14] Sabse badi galti jo naye creators karte hain...', 'note': 'Line chuno ya timestamp daalo'},
             'lines': [
                 ('Ab hissa *chuno*.', 'अब हिस्सा चुनो।'),
                 ('*Transcript* me se lines select karo,', 'ट्रांसक्रिप्ट में से लाइन्स सिलेक्ट करो,'),
                 ('ya *timestamp* daalo.', 'या टाइमस्टैम्प डालो।'),
                 ('Kuch jagah YouTube khud *suggest* bhi karta hai.', 'कुछ जगह यूट्यूब ख़ुद सजेस्ट भी करता है।'),
             ]},
            {'label': '03 · auto', 'graphic': {'kind': 'compare', 'left': {'label': 'Pehle', 'value': 'Horizontal', 'ok': False}, 'right': {'label': 'Short', 'value': 'Vertical 9:16', 'ok': True}},
             'lines': [
                 ('Horizontal video ko ye *vertical* me badal deta hai.', 'हॉरिज़ॉन्टल वीडियो को ये वर्टिकल में बदल देता है।'),
                 ('Aapko alag se *edit* nahi karna.', 'आपको अलग से एडिट नहीं करना।'),
                 ('Kuch cases me *captions* bhi khud lagte hain.', 'कुछ केसेज़ में कैप्शन्स भी ख़ुद लगते हैं।'),
                 ('Aur Short pe aapki *long video* ka link judta hai.', 'और शॉर्ट पे आपकी लॉन्ग वीडियो का लिंक जुड़ता है।'),
             ]},
            {'label': '04 · fayda', 'graphic': {'kind': 'number', 'label': 'SHORT → LONG VIDEO', 'from': 'Views', 'to': 'Watch time', 'badge': 'LINKED', 'switchLine': 1},
             'lines': [
                 ('Fayda samjho.', 'फ़ायदा समझो।'),
                 ('Short dekhne wala seedha aapki *long video* pe jaa sakta hai.', 'शॉर्ट देखने वाला सीधा आपकी लॉन्ग वीडियो पे जा सकता है।'),
                 ('Matlab Shorts se *watch time* bhi.', 'मतलब शॉर्ट्स से वॉच टाइम भी।'),
                 ('Isliye har Short ko long video ka *teaser* banao.', 'इसलिए हर शॉर्ट को लॉन्ग वीडियो का टीज़र बनाओ।'),
             ]},
            {'label': '05 · shartein', 'graphic': {'kind': 'checklist', 'title': 'Kaunsi video *chalegi*?', 'items': [
                {'text': 'Aapki apni public long video', 'ok': True, 'line': 1},
                {'text': 'Private ya unlisted', 'ok': False, 'line': 2},
                {'text': 'Copyright claim wali', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Par har video nahi *chalegi*.', 'पर हर वीडियो नहीं चलेगी।'),
                 ('Sirf aapki apni *public* long video.', 'सिर्फ़ आपकी अपनी पब्लिक लॉन्ग वीडियो।'),
                 ('Private ya unlisted *nahi*.', 'प्राइवेट या अनलिस्टेड नहीं।'),
                 ('Aur jis pe *copyright* claim hai, wo bhi nahi.', 'और जिस पे कॉपीराइट क्लेम है, वो भी नहीं।'),
             ]},
            {'label': '06 · tip', 'graphic': {'kind': 'chat', 'who': 'Pro tip', 'text': 'Har Short ke pehle 2 second me hook rakho: sawaal, number ya shocking line.', 'note': 'Hook wali line se cut shuru karo'},
             'lines': [
                 ('Meri tip.', 'मेरी टिप।'),
                 ('Cut wahan se *shuru* karo jahan hook ho.', 'कट वहाँ से शुरू करो जहाँ हुक हो।'),
                 ('Koi *sawaal*, number ya shocking line.', 'कोई सवाल, नंबर या शॉकिंग लाइन।'),
                 ('Shorts ab *3 minute* tak ho sakte hain,', 'शॉर्ट्स अब तीन मिनट तक हो सकते हैं,'),
                 ('par *chhota* aur tight rakho.', 'पर छोटा और टाइट रखो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SHORTS'},
             'lines': [
                 ('Aapki kitni long videos *padi* hain?', 'आपकी कितनी लॉन्ग वीडियोज़ पड़ी हैं?'),
                 ('Aaj ek *try* karo.', 'आज एक ट्राय करो।'),
                 ('Comment me *SHORTS* likho,', 'कमेंट में शॉर्ट्स लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 20 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-recap-top-fan',
        'title': 'YouTube Recap top fan',
        'sections': [
            {'label': 'recap', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE RECAP 2026', 'big': 'Aap kiske\n*top fan* ho?', 'sub': 'Naya badge'},
             'lines': [
                 ('YouTube *Recap 2026* aa gaya hai.', 'यूट्यूब रीकैप दो हज़ार छब्बीस आ गया है।'),
                 ('Aur isme ek naya *top fan* badge hai.', 'और इसमें एक नया टॉप फ़ैन बैज है।'),
                 ('Creators ke liye ye *mauka* hai.', 'क्रिएटर्स के लिए ये मौक़ा है।'),
                 ('Fans ke saath *rishta* banane ka.', 'फ़ैन्स के साथ रिश्ता बनाने का।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'number', 'label': 'TOP FAN BADGE · har creator ke', 'from': 'Sab fans', 'to': 'Top 5,000', 'badge': 'TOP FAN', 'switchLine': 1},
             'lines': [
                 ('Agar aap kisi creator ke *sabse bade* fans me ho,', 'अगर आप किसी क्रिएटर के सबसे बड़े फ़ैन्स में हो,'),
                 ('yaani *top 5,000* me,', 'यानी टॉप पाँच हज़ार में,'),
                 ('ya *shuruaati* subscribers me,', 'या शुरुआती सब्सक्राइबर्स में,'),
                 ('to aapke Recap me *top fan* badge aayega.', 'तो आपके रीकैप में टॉप फ़ैन बैज आएगा।'),
                 ('YouTube ne ye nahi bataya ki top fan *kaise* naapte hain.', 'यूट्यूब ने ये नहीं बताया कि टॉप फ़ैन कैसे नापते हैं।'),
             ]},
            {'label': '02 · kahan', 'graphic': {'kind': 'phone', 'title': 'YouTube · You', 'rows': ['History', 'Playlists', 'Recap 2026'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('Recap *1 December* se live hai.', 'रीकैप एक दिसंबर से लाइव है।'),
                 ('App me *You* tab pe Recap dhundo.', 'ऐप में यू टैब पे रीकैप ढूँढो।'),
                 ('Isme *scrapbook* aur quiz bhi hai.', 'इसमें स्क्रैपबुक और क्विज़ भी है।'),
             ]},
            {'label': '03 · catch', 'graphic': {'kind': 'alert', 'app': 'Creators ke liye', 'title': 'List nahi milti', 'text': 'Creator ko pata nahi chalta ki uske top fans kaun hain.', 'line': 1},
             'lines': [
                 ('Creators ke liye ek *catch* hai.', 'क्रिएटर्स के लिए एक कैच है।'),
                 ('Aapko top fans ki *list* nahi milti.', 'आपको टॉप फ़ैन्स की लिस्ट नहीं मिलती।'),
                 ('Studio me koi *report* nahi hai.', 'स्टूडियो में कोई रिपोर्ट नहीं है।'),
                 ('Koi *notification* bhi nahi aata.', 'कोई नोटिफ़िकेशन भी नहीं आता।'),
             ]},
            {'label': '04 · use karo', 'graphic': {'kind': 'checklist', 'title': 'Creators kya *karein*?', 'items': [
                {'text': 'Fans ko Recap share karne bolo', 'ok': True, 'line': 1},
                {'text': 'Unki story reshare karo', 'ok': True, 'line': 2},
                {'text': 'Community post me shoutout', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('To creators kya karein?', 'तो क्रिएटर्स क्या करें?'),
                 ('Fans ko bolo, apna badge *screenshot* share karein.', 'फ़ैन्स को बोलो, अपना बैज स्क्रीनशॉट शेयर करें।'),
                 ('Unki stories *reshare* karo.', 'उनकी स्टोरीज़ रीशेयर करो।'),
                 ('Community post me unko *shoutout* do.', 'कम्युनिटी पोस्ट में उनको शाउटआउट दो।'),
                 ('Best comment ko *pin* karke reply do.', 'बेस्ट कमेंट को पिन करके रिप्लाई दो।'),
             ]},
            {'label': '05 · fayda', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'FAN', 'title': 'Badge share'}, {'top': 'DOST', 'title': 'Channel dekhe'}, {'top': 'AAP', 'title': 'Naye subs'},
            ], 'nextLine': 1},
             'lines': [
                 ('Isse kya hoga?', 'इससे क्या होगा?'),
                 ('Fan *khush*, wo badge share karega.', 'फ़ैन ख़ुश, वो बैज शेयर करेगा।'),
                 ('Uske dost aapka *channel* dekhenge.', 'उसके दोस्त आपका चैनल देखेंगे।'),
                 ('Free ka *promotion*.', 'फ़्री का प्रमोशन।'),
                 ('Aur fans ke saath *rishta* aur gehra.', 'और फ़ैन्स के साथ रिश्ता और गहरा।'),
             ]},
            {'label': '06 · idea', 'graphic': {'kind': 'chat', 'who': 'Post idea', 'text': 'Kya aap mere top fan ho? Apna Recap badge comment me bhejo, sabko shoutout milega!', 'note': 'Ye line copy karo'},
             'lines': [
                 ('Ek ready *post* idea.', 'एक रेडी पोस्ट आइडिया।'),
                 ('Kya aap mere *top fan* ho?', 'क्या आप मेरे टॉप फ़ैन हो?'),
                 ('Badge bhejo, sabko *shoutout* milega.', 'बैज भेजो, सबको शाउटआउट मिलेगा।'),
                 ('Isse *comments* bhi badhenge.', 'इससे कमेंट्स भी बढ़ेंगे।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'FAN'},
             'lines': [
                 ('Aap kiske top fan nikle?', 'आप किसके टॉप फ़ैन निकले?'),
                 ('Ya aapka *koi* top fan hai?', 'या आपका कोई टॉप फ़ैन है?'),
                 ('Comment me *FAN* likho,', 'कमेंट में फ़ैन लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
]

# ── Batch 3 (Dec 2026) ─────────────────────────────────────────────
REELS += [
    # 21 ────────────────────────────────────────────────────────────
    {
        'id': 'wa-scam-alert',
        'title': 'WhatsApp Scam Alert',
        'sections': [
            {'label': 'naya feature', 'graphic': {'kind': 'title', 'kicker': 'WHATSAPP + SEBI · DEC 2026', 'big': 'WhatsApp ka\n*Scam Alert*', 'sub': 'Anjaan number se fraud? Chat ruk jayegi'},
             'lines': [
                 ('Anjaan number se *stock tip* aati hai?', 'अनजान नंबर से स्टॉक टिप आती है?'),
                 ('WhatsApp ne naya *Scam Alert* nikala hai.', 'व्हाट्सऐप ने नया स्कैम अलर्ट निकाला है।'),
                 ('Aur isme *SEBI* ne bhi madad ki hai.', 'और इसमें सेबी ने भी मदद की है।'),
             ]},
            {'label': '01 · kaam kaise', 'graphic': {'kind': 'alert', 'app': 'WhatsApp · Scam Alert', 'title': 'Ye chat roki gayi', 'text': 'Sender kahan se message kar raha hai, aur common groups kaunse hain, dekho.', 'line': 1},
             'lines': [
                 ('Anjaan number se scam jaisa *message* aaya,', 'अनजान नंबर से स्कैम जैसा मैसेज आया,'),
                 ('to WhatsApp chat ko *pause* kar dega.', 'तो व्हाट्सऐप चैट को पॉज़ कर देगा।'),
                 ('Aur batayega sender *kahan* se message kar raha hai.', 'और बताएगा सेंडर कहाँ से मैसेज कर रहा है।'),
                 ('Kaunse *groups* aap dono me common hain.', 'कौनसे ग्रुप्स आप दोनों में कॉमन हैं।'),
             ]},
            {'label': '02 · privacy', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'PHONE', 'title': 'Sirf phone pe'}, {'top': 'E2E', 'title': 'Encrypted'}, {'top': 'OPTIONAL', 'title': 'Aapki marzi'},
            ], 'nextLine': 1},
             'lines': [
                 ('Privacy ka kya?', 'प्राइवेसी का क्या?'),
                 ('WhatsApp kehta hai ye *sirf* aapke phone pe chalta hai.', 'व्हाट्सऐप कहता है ये सिर्फ़ आपके फ़ोन पे चलता है।'),
                 ('Messages *end-to-end* encrypted rehte hain.', 'मैसेजेज़ एंड टू एंड एन्क्रिप्टेड रहते हैं।'),
                 ('Aur ye *optional* hai, on aapko karna hai.', 'और ये ऑप्शनल है, ऑन आपको करना है।'),
             ]},
            {'label': '03 · on karo', 'graphic': {'kind': 'phone', 'title': 'Settings · Account', 'rows': ['Privacy', 'Security', 'Scam Alert'], 'toggle': 2, 'toggleLine': 1},
             'lines': [
                 ('On kaise karein?', 'ऑन कैसे करें?'),
                 ('Settings, phir *Account*,', 'सेटिंग्स, फिर अकाउंट,'),
                 ('phir *Scam Alert*, aur on.', 'फिर स्कैम अलर्ट, और ऑन।'),
                 ('Option nahi dikha? Ye *dheere dheere* aa raha hai.', 'ऑप्शन नहीं दिखा? ये धीरे धीरे आ रहा है।'),
                 ('App *update* karke rakho.', 'ऐप अपडेट करके रखो।'),
             ]},
            {'label': '04 · limit', 'graphic': {'kind': 'compare', 'left': {'label': 'Contact me fraudster', 'value': 'Shayad nahi pakdega', 'ok': False}, 'right': {'label': 'Anjaan number', 'value': 'Alert milega', 'ok': True}},
             'lines': [
                 ('Lekin ye *jaadu* nahi hai.', 'लेकिन ये जादू नहीं है।'),
                 ('Jo scammer pehle se aapke *contacts* me hai,', 'जो स्कैमर पहले से आपके कॉन्टैक्ट्स में है,'),
                 ('ya naya tareeka use kare, wo *chhoot* sakta hai.', 'या नया तरीका यूज़ करे, वो छूट सकता है।'),
                 ('SEBI ne bhi kaha, *saavdhani* zaroori hai.', 'सेबी ने भी कहा, सावधानी ज़रूरी है।'),
             ]},
            {'label': '05 · SEBI tips', 'graphic': {'kind': 'checklist', 'title': 'SEBI ki *salah*', 'items': [
                {'text': 'Anjaan stock tip groups join mat karo', 'ok': False, 'line': 1},
                {'text': 'Foreign number wale "expert" se bacho', 'ok': False, 'line': 2},
                {'text': 'Advisor ka SEBI registration check karo', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('SEBI ki teen *salah*.', 'सेबी की तीन सलाह।'),
                 ('Anjaan logon ke stock tip *groups* join mat karo.', 'अनजान लोगों के स्टॉक टिप ग्रुप्स जॉइन मत करो।'),
                 ('Khaas kar *foreign* number wale groups.', 'ख़ास कर फ़ॉरेन नंबर वाले ग्रुप्स।'),
                 ('Paisa dene se pehle *SEBI registration* check karo.', 'पैसा देने से पहले सेबी रजिस्ट्रेशन चेक करो।'),
             ]},
            {'label': '06 · share karo', 'graphic': {'kind': 'chat', 'who': 'Family group', 'text': 'WhatsApp me Settings > Account > Scam Alert ON kar lo. Anjaan stock tip groups se door raho.', 'note': 'Ye message forward karo'},
             'lines': [
                 ('Ye ghar walon ko *zaroor* bhejo.', 'ये घर वालों को ज़रूर भेजो।'),
                 ('Sabse zyada fraud *bade* logon ke saath hota hai.', 'सबसे ज़्यादा फ़्रॉड बड़े लोगों के साथ होता है।'),
                 ('Ek message, *bada* nuksaan bacha sakta hai.', 'एक मैसेज, बड़ा नुक़सान बचा सकता है।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SAFE'},
             'lines': [
                 ('Aapko kabhi aisa *scam* message aaya?', 'आपको कभी ऐसा स्कैम मैसेज आया?'),
                 ('Feature on kar liya?', 'फ़ीचर ऑन कर लिया?'),
                 ('Comment me *SAFE* likho,', 'कमेंट में सेफ़ लिखो,'),
                 ('aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 22 ────────────────────────────────────────────────────────────
    {
        'id': 'wa-schedule-msg',
        'title': 'WhatsApp scheduled messages',
        'sections': [
            {'label': 'finally', 'graphic': {'kind': 'title', 'kicker': 'WHATSAPP · ANDROID + iPHONE', 'big': 'Message ab\n*schedule* karo', 'sub': '14 din pehle tak set karo'},
             'lines': [
                 ('Raat 12 baje *birthday wish* bhejna bhool jaate ho?', 'रात बारह बजे बर्थडे विश भेजना भूल जाते हो?'),
                 ('Ab WhatsApp pe message *schedule* kar sakte ho.', 'अब व्हाट्सऐप पे मैसेज शेड्यूल कर सकते हो।'),
                 ('Bahut time se *maanga* gaya feature, finally aa gaya.', 'बहुत टाइम से माँगा गया फ़ीचर, फ़ाइनली आ गया।'),
             ]},
            {'label': '01 · timing', 'graphic': {'kind': 'cards', 'cards': [{'top': 'MIN', 'title': '10 minute aage'}, {'top': 'MAX', 'title': '14 din aage'}, {'top': 'KAHAN', 'title': 'Chat + group'}], 'nextLine': 1},
             'lines': [
                 ('Kam se kam *10 minute* aage,', 'कम से कम दस मिनट आगे,'),
                 ('aur zyada se zyada *14 din* aage.', 'और ज़्यादा से ज़्यादा चौदह दिन आगे।'),
                 ('Personal chat aur *group*, dono me.', 'पर्सनल चैट और ग्रुप, दोनों में।'),
                 ('Android aur *iPhone*, dono pe aa raha hai.', 'ऐंड्रॉइड और आईफ़ोन, दोनों पे आ रहा है।'),
             ]},
            {'label': '02 · kya jayega', 'graphic': {'kind': 'checklist', 'title': 'Kya *schedule* hoga?', 'items': [
                {'text': 'Text, photo, video', 'ok': True, 'line': 1},
                {'text': 'Voice note, document', 'ok': False, 'line': 2},
                {'text': 'WhatsApp Web, Business app', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Kya kya bhej sakte ho?', 'क्या क्या भेज सकते हो?'),
                 ('*Text*, photo aur video.', 'टेक्स्ट, फ़ोटो और वीडियो।'),
                 ('*Voice note* aur document abhi nahi.', 'वॉइस नोट और डॉक्यूमेंट अभी नहीं।'),
                 ('Aur WhatsApp Web, Business app me *abhi* nahi.', 'और व्हाट्सऐप वेब, बिज़नेस ऐप में अभी नहीं।'),
             ]},
            {'label': '03 · group rule', 'graphic': {'kind': 'compare', 'left': {'label': 'Baad me join kiya', 'value': 'Message nahi milega', 'ok': False}, 'right': {'label': 'Schedule ke time member', 'value': 'Message milega', 'ok': True}},
             'lines': [
                 ('Group me ek *twist* hai.', 'ग्रुप में एक ट्विस्ट है।'),
                 ('Jo schedule ke time *member* the, unko milega.', 'जो शेड्यूल के टाइम मेम्बर थे, उनको मिलेगा।'),
                 ('Jo *baad* me join kare, unko nahi.', 'जो बाद में जॉइन करे, उनको नहीं।'),
                 ('Isliye bade announcement se pehle *members* add kar lo.', 'इसलिए बड़े अनाउंसमेंट से पहले मेम्बर्स ऐड कर लो।'),
             ]},
            {'label': '04 · business', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'OFFER', 'title': 'Sale reminder'}, {'top': 'LIVE', 'title': 'Reel / live alert'}, {'top': 'WISH', 'title': 'Client birthday'},
            ], 'nextLine': 1},
             'lines': [
                 ('Creators aur shop walon ke liye *kamaal* ka hai.', 'क्रिएटर्स और शॉप वालों के लिए कमाल का है।'),
                 ('Sale ka *reminder* pehle se set karo.', 'सेल का रिमाइंडर पहले से सेट करो।'),
                 ('Nayi reel ya *live* ka alert group me.', 'नई रील या लाइव का अलर्ट ग्रुप में।'),
                 ('Client ka *birthday* kabhi miss nahi.', 'क्लाइंट का बर्थडे कभी मिस नहीं।'),
             ]},
            {'label': '05 · nahi dikha?', 'graphic': {'kind': 'checklist', 'title': 'Option *nahi* dikha?', 'items': [
                {'text': 'Play Store / App Store se update', 'ok': True, 'line': 1},
                {'text': 'Kuch hafte wait karo', 'ok': True, 'line': 2},
                {'text': 'Fake "schedule" apps se bacho', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Aapko abhi nahi dikha?', 'आपको अभी नहीं दिखा?'),
                 ('Pehle WhatsApp *update* karo.', 'पहले व्हाट्सऐप अपडेट करो।'),
                 ('Ye sabko *dheere dheere* mil raha hai.', 'ये सबको धीरे धीरे मिल रहा है।'),
                 ('Aur kisi *fake* schedule app ko permission mat do.', 'और किसी फ़ेक शेड्यूल ऐप को परमिशन मत दो।'),
             ]},
            {'label': '06 · tip', 'graphic': {'kind': 'chat', 'who': 'Scheduled · 12:00 AM', 'text': 'Happy Birthday bhai! 🎂 Saal bhar khush raho.', 'note': 'Aaj hi set karo'},
             'lines': [
                 ('Mera tip?', 'मेरा टिप?'),
                 ('Is mahine ke saare *birthdays* aaj hi set kar do.', 'इस महीने के सारे बर्थडेज़ आज ही सेट कर दो।'),
                 ('Sab sochenge aap *raat 12 baje* jaage the.', 'सब सोचेंगे आप रात बारह बजे जागे थे।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'TIME'},
             'lines': [
                 ('Aap pehla message *kisko* schedule karoge?', 'आप पहला मैसेज किसको शेड्यूल करोगे?'),
                 ('Comment me *TIME* likho,', 'कमेंट में टाइम लिखो,'),
                 ('aur *follow* karo,', 'और फ़ॉलो करो,'),
                 ('aise hi *updates* ke liye!', 'ऐसे ही अपडेट्स के लिए!'),
             ]},
        ],
    },
    # 23 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-dynamic-thumbnails',
        'title': 'YouTube Dynamic Thumbnails',
        'sections': [
            {'label': 'naya tool', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE STUDIO · DEC 2026', 'big': 'Ek video,\n*3 thumbnail*', 'sub': 'Har audience ko alag thumbnail'},
             'lines': [
                 ('Thumbnail choose karne me *ghanta* lagta hai?', 'थंबनेल चूज़ करने में घंटा लगता है?'),
                 ('Ab ek video pe *teen* thumbnail laga sakte ho.', 'अब एक वीडियो पे तीन थंबनेल लगा सकते हो।'),
                 ('YouTube ka naya feature: *Dynamic Thumbnails*.', 'यूट्यूब का नया फ़ीचर: डायनेमिक थंबनेल्स।'),
             ]},
            {'label': '01 · kaise', 'graphic': {'kind': 'tools', 'items': [
                {'abbr': '1', 'name': 'Thumbnail A', 'what': 'Face + bada text'},
                {'abbr': '2', 'name': 'Thumbnail B', 'what': 'Result / before-after'},
                {'abbr': '3', 'name': 'Thumbnail C', 'what': 'Sawaal wala'},
            ]},
             'lines': [
                 ('Aap *teen* thumbnail upload karo.', 'आप तीन थंबनेल अपलोड करो।'),
                 ('Har thumbnail ke saath alag *title* bhi de sakte ho.', 'हर थंबनेल के साथ अलग टाइटल भी दे सकते हो।'),
                 ('Shuru me YouTube sabko *mix* karke dikhata hai.', 'शुरू में यूट्यूब सबको मिक्स करके दिखाता है।'),
                 ('Phir har *group* ko wo dikhata hai jo zyada chale.', 'फिर हर ग्रुप को वो दिखाता है जो ज़्यादा चले।'),
             ]},
            {'label': '02 · fark', 'graphic': {'kind': 'compare', 'left': {'label': 'Test & Compare', 'value': 'Ek winner, sabko', 'ok': False}, 'right': {'label': 'Dynamic', 'value': 'Alag log, alag thumbnail', 'ok': True}},
             'lines': [
                 ('Pehle *Test and Compare* tha.', 'पहले टेस्ट ऐंड कम्पेयर था।'),
                 ('Wo ek *winner* chunta tha, sabko wahi dikhata tha.', 'वो एक विनर चुनता था, सबको वही दिखाता था।'),
                 ('Dynamic me teeno *chalte* rehte hain.', 'डायनेमिक में तीनों चलते रहते हैं।'),
                 ('Jab tak aap khud *band* na karo.', 'जब तक आप ख़ुद बंद न करो।'),
             ]},
            {'label': '03 · watch time', 'graphic': {'kind': 'number', 'label': 'YOUTUBE KYA DEKHTA HAI', 'from': 'Clicks', 'to': 'Watch time', 'badge': 'IMPORTANT', 'switchLine': 1},
             'lines': [
                 ('Ek important baat.', 'एक इम्पॉर्टेंट बात।'),
                 ('Ye sirf click nahi, *watch time* dekhta hai.', 'ये सिर्फ़ क्लिक नहीं, वॉच टाइम देखता है।'),
                 ('Yaani *clickbait* thumbnail kaam nahi aayega.', 'यानी क्लिकबेट थंबनेल काम नहीं आएगा।'),
                 ('Thumbnail wahi do jo video *sach* me deta hai.', 'थंबनेल वही दो जो वीडियो सच में देता है।'),
                 ('Warna log aayenge, aur *turant* chale jayenge.', 'वरना लोग आएँगे, और तुरंत चले जाएँगे।'),
             ]},
            {'label': '04 · shart', 'graphic': {'kind': 'checklist', 'title': 'Shartein *yaad* rakho', 'items': [
                {'text': 'Setup sirf desktop pe', 'ok': True, 'line': 1},
                {'text': 'Advanced features access chahiye', 'ok': True, 'line': 2},
                {'text': 'Shorts, Made for Kids, age-restricted', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Kuch *shartein* hain.', 'कुछ शर्तें हैं।'),
                 ('Setup sirf *computer* se hoga, YouTube Studio me.', 'सेटअप सिर्फ़ कम्प्यूटर से होगा, यूट्यूब स्टूडियो में।'),
                 ('Channel pe *advanced features* on hone chahiye.', 'चैनल पे एडवांस्ड फ़ीचर्स ऑन होने चाहिए।'),
                 ('Aur *Shorts* pe ye nahi chalega.', 'और शॉर्ट्स पे ये नहीं चलेगा।'),
                 ('Made for Kids aur *age-restricted* video pe bhi nahi.', 'मेड फ़ॉर किड्स और एज रिस्ट्रिक्टेड वीडियो पे भी नहीं।'),
                 ('Result aap *mobile* pe bhi dekh sakte ho.', 'रिज़ल्ट आप मोबाइल पे भी देख सकते हो।'),
             ]},
            {'label': '05 · formula', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'A', 'title': 'Emotion'}, {'top': 'B', 'title': 'Result'}, {'top': 'C', 'title': 'Curiosity'},
            ], 'nextLine': 1},
             'lines': [
                 ('Teen thumbnail kaise *banao*?', 'तीन थंबनेल कैसे बनाओ?'),
                 ('Ek me aapka *chehra* aur emotion.', 'एक में आपका चेहरा और इमोशन।'),
                 ('Ek me *result*, jaise before after.', 'एक में रिज़ल्ट, जैसे बिफ़ोर आफ़्टर।'),
                 ('Aur ek me *sawaal*, jo curiosity jagaye.', 'और एक में सवाल, जो क्यूरियोसिटी जगाए।'),
                 ('Teeno alag *rakho*, tabhi seekh milegi.', 'तीनों अलग रखो, तभी सीख मिलेगी।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'THUMB'},
             'lines': [
                 ('Aapko ye feature *mila*?', 'आपको ये फ़ीचर मिला?'),
                 ('Comment me *THUMB* likho,', 'कमेंट में थंब लिखो,'),
                 ('main thumbnail ke aur *tips* dunga.', 'मैं थंबनेल के और टिप्स दूँगा।'),
                 ('Aur *follow* karo!', 'और फ़ॉलो करो!'),
             ]},
        ],
    },
    # 24 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-video-banner',
        'title': 'YouTube video banner',
        'sections': [
            {'label': 'naya update', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE · CHANNEL PAGE', 'big': 'Banner ab\n*video* hoga', 'sub': 'Channel ke top pe looping clip'},
             'lines': [
                 ('Aapke YouTube channel ka *banner* boring hai?', 'आपके यूट्यूब चैनल का बैनर बोरिंग है?'),
                 ('Ab wahan *chalti hui video* laga sakte ho.', 'अब वहाँ चलती हुई वीडियो लगा सकते हो।'),
                 ('YouTube ke CEO *Neal Mohan* ne ye announce kiya.', 'यूट्यूब के सीईओ नील मोहन ने ये अनाउंस किया।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'compare', 'left': {'label': 'Pehle', 'value': 'Static photo', 'ok': False}, 'right': {'label': 'Ab', 'value': 'Looping video', 'ok': True}},
             'lines': [
                 ('Pehle banner sirf ek *photo* tha.', 'पहले बैनर सिर्फ़ एक फ़ोटो था।'),
                 ('Ab apni kisi video ka *hissa* chun lo.', 'अब अपनी किसी वीडियो का हिस्सा चुन लो।'),
                 ('Wo channel ke *upar* bina awaaz loop me chalega.', 'वो चैनल के ऊपर बिना आवाज़ लूप में चलेगा।'),
                 ('Mobile aur *desktop*, dono pe.', 'मोबाइल और डेस्कटॉप, दोनों पे।'),
                 ('Naya visitor aate hi *samajh* jayega aap kya banate ho.', 'नया विज़िटर आते ही समझ जाएगा आप क्या बनाते हो।'),
             ]},
            {'label': '02 · shart', 'graphic': {'kind': 'checklist', 'title': 'Kaunsi video *chalegi*?', 'items': [
                {'text': 'Horizontal 16:9 video', 'ok': True, 'line': 1},
                {'text': 'Kam se kam 6 second', 'ok': True, 'line': 2},
                {'text': 'Public ya unlisted', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('Video kaisi honi chahiye?', 'वीडियो कैसी होनी चाहिए?'),
                 ('*Horizontal*, yaani sixteen by nine.', 'हॉरिज़ॉन्टल, यानी सिक्सटीन बाय नाइन।'),
                 ('Kam se kam *6 second* lambi.', 'कम से कम छह सेकंड लंबी।'),
                 ('Public ho ya *unlisted*, dono chalegi.', 'पब्लिक हो या अनलिस्टेड, दोनों चलेगी।'),
                 ('Shorts wali *vertical* video yahan nahi chalegi.', 'शॉर्ट्स वाली वर्टिकल वीडियो यहाँ नहीं चलेगी।'),
             ]},
            {'label': '03 · kya lagayein', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'BEST', 'title': 'Best moment'}, {'top': 'WORK', 'title': 'Behind the scenes'}, {'top': 'BRAND', 'title': 'Product / shop'},
            ], 'nextLine': 1},
             'lines': [
                 ('Banner me kya *dikhayein*?', 'बैनर में क्या दिखाएँ?'),
                 ('Apni best video ka *wow* moment.', 'अपनी बेस्ट वीडियो का वाउ मोमेंट।'),
                 ('Ya *shooting* ke peeche ka scene.', 'या शूटिंग के पीछे का सीन।'),
                 ('Business ho to apna *product* ya shop.', 'बिज़नेस हो तो अपना प्रोडक्ट या शॉप।'),
                 ('Bas pehle *second* me samajh aaye aap kya karte ho.', 'बस पहले सेकंड में समझ आए आप क्या करते हो।'),
             ]},
            {'label': '04 · GIF comments', 'graphic': {'kind': 'chat', 'who': 'Comments · mobile', 'text': '🔥 GIF reply — ab mobile pe bhi', 'note': 'Fans ke saath maza'},
             'lines': [
                 ('Saath me do aur *updates*.', 'साथ में दो और अपडेट्स।'),
                 ('Mobile pe comments me ab *GIF* bhi chalega.', 'मोबाइल पे कमेंट्स में अब जिफ़ भी चलेगा।'),
                 ('Fans ko *GIF* se reply karo, engagement badhega.', 'फ़ैन्स को जिफ़ से रिप्लाई करो, एंगेजमेंट बढ़ेगा।'),
                 ('Bas *dhyan* rahe, reply relevant ho.', 'बस ध्यान रहे, रिप्लाई रिलेवेंट हो।'),
             ]},
            {'label': '05 · deepfake', 'graphic': {'kind': 'alert', 'app': 'YouTube · Likeness detection', 'title': 'Aapke chehre wali AI video mili', 'text': 'Review karo aur hatane ki request bhejo.', 'line': 1},
             'lines': [
                 ('Aur *likeness detection* ab mobile app me aa raha hai.', 'और लाइकनेस डिटेक्शन अब मोबाइल ऐप में आ रहा है।'),
                 ('Koi aapke chehre se *AI video* banaye,', 'कोई आपके चेहरे से एआई वीडियो बनाए,'),
                 ('to aap review karke *hatane* ki request de sakte ho.', 'तो आप रिव्यू करके हटाने की रिक्वेस्ट दे सकते हो।'),
                 ('Creators ke liye ye *bahut* zaroori hai.', 'क्रिएटर्स के लिए ये बहुत ज़रूरी है।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'BANNER'},
             'lines': [
                 ('Aap banner me *kaunsa* clip lagaoge?', 'आप बैनर में कौनसा क्लिप लगाओगे?'),
                 ('Comment me *BANNER* likho,', 'कमेंट में बैनर लिखो,'),
                 ('aur *follow* karo,', 'और फ़ॉलो करो,'),
                 ('YouTube growth ke liye!', 'यूट्यूब ग्रोथ के लिए!'),
             ]},
        ],
    },
    # 25 ────────────────────────────────────────────────────────────
    {
        'id': 'google-dec-core-update',
        'title': 'Google December core update',
        'sections': [
            {'label': 'alert', 'graphic': {'kind': 'title', 'kicker': 'GOOGLE SEARCH · DEC 2026', 'big': 'Google ne\n*pehle hi bata* diya', 'sub': 'December core update aa raha hai'},
             'lines': [
                 ('Website ya Google *Business* profile hai?', 'वेबसाइट या गूगल बिज़नेस प्रोफ़ाइल है?'),
                 ('To ye *zaroor* suno.', 'तो ये ज़रूर सुनो।'),
                 ('Google ka *December core update* aa raha hai.', 'गूगल का दिसंबर कोर अपडेट आ रहा है।'),
             ]},
            {'label': '01 · pehli baar', 'graphic': {'kind': 'number', 'label': 'CORE UPDATE · ADVANCE NOTICE', 'from': 'Bina bataye', 'to': 'Pehle bataya', 'badge': 'PEHLI BAAR', 'switchLine': 1},
             'lines': [
                 ('Aam taur pe Google *bina bataye* update karta hai.', 'आम तौर पे गूगल बिना बताए अपडेट करता है।'),
                 ('Is baar *pehli baar* advance me bataya.', 'इस बार पहली बार एडवांस में बताया।'),
                 ('*24 November* ko announce kiya,', 'चौबीस नवंबर को अनाउंस किया,'),
                 ('aur kaha, start hone wale *din* bhi batayenge.', 'और कहा, स्टार्ट होने वाले दिन भी बताएँगे।'),
             ]},
            {'label': '02 · kya badlega', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'RANK', 'title': 'Relevant content upar'}, {'top': 'YOU', 'title': 'Personal results'}, {'top': 'ALL', 'title': 'Hindi bhi'},
            ], 'nextLine': 1},
             'lines': [
                 ('Google ke hisaab se kya *badlega*?', 'गूगल के हिसाब से क्या बदलेगा?'),
                 ('*Relevant* content ko behtar rank karna.', 'रिलेवेंट कंटेंट को बेहतर रैंक करना।'),
                 ('Results ko aur *personal* banana.', 'रिज़ल्ट्स को और पर्सनल बनाना।'),
                 ('Aur ye har *bhasha* me hoga, Hindi me bhi.', 'और ये हर भाषा में होगा, हिंदी में भी।'),
             ]},
            {'label': '03 · traffic', 'graphic': {'kind': 'compare', 'left': {'label': 'Update ke dauraan', 'value': 'Panic changes', 'ok': False}, 'right': {'label': 'Update ke dauraan', 'value': 'Wait + note karo', 'ok': True}},
             'lines': [
                 ('Update ke time traffic *upar neeche* ho sakta hai.', 'अपडेट के टाइम ट्रैफ़िक ऊपर नीचे हो सकता है।'),
                 ('Pichle updates *do hafte* tak chale.', 'पिछले अपडेट्स दो हफ़्ते तक चले।'),
                 ('Isliye *ghabrao* mat.', 'इसलिए घबराओ मत।'),
                 ('Update *poora* hone tak koi bada change mat karo.', 'अपडेट पूरा होने तक कोई बड़ा चेंज मत करो।'),
                 ('Google khud *status dashboard* pe batata hai kab khatam hua.', 'गूगल ख़ुद स्टेटस डैशबोर्ड पे बताता है कब ख़त्म हुआ।'),
             ]},
            {'label': '04 · ye karo', 'graphic': {'kind': 'checklist', 'title': 'Abhi ye *karo*', 'items': [
                {'text': 'Search Console me baseline note karo', 'ok': True, 'line': 1},
                {'text': 'Purane pages update karo', 'ok': True, 'line': 2},
                {'text': 'Customer ke sawaalon ka seedha jawab', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('Abhi kya karein?', 'अभी क्या करें?'),
                 ('*Search Console* me abhi ka traffic note kar lo.', 'सर्च कंसोल में अभी का ट्रैफ़िक नोट कर लो।'),
                 ('Purane pages ki *info* update karo.', 'पुराने पेजेज़ की इन्फ़ो अपडेट करो।'),
                 ('Customer jo *poochte* hain, uska seedha jawab likho.', 'कस्टमर जो पूछते हैं, उसका सीधा जवाब लिखो।'),
             ]},
            {'label': '05 · mat karo', 'graphic': {'kind': 'checklist', 'title': 'Ye *galti* mat karo', 'items': [
                {'text': 'AI se bulk copy-paste pages', 'ok': False, 'line': 1},
                {'text': 'Keyword stuffing', 'ok': False, 'line': 2},
                {'text': 'Sasti backlinks kharidna', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Aur ye *galtiyan* mat karo.', 'और ये ग़लतियाँ मत करो।'),
                 ('AI se *bulk* me copy paste pages.', 'एआई से बल्क में कॉपी पेस्ट पेजेज़।'),
                 ('Ek hi *keyword* baar baar bharna.', 'एक ही कीवर्ड बार बार भरना।'),
                 ('Aur *sasti* backlinks kharidna.', 'और सस्ती बैकलिंक्स ख़रीदना।'),
             ]},
            {'label': '06 · rule', 'graphic': {'kind': 'chat', 'who': 'Google ka seedha rule', 'text': 'Logon ke liye likho, Google ke liye nahi.', 'note': 'Yahi asli SEO hai'},
             'lines': [
                 ('Simple rule yaad rakho.', 'सिंपल रूल याद रखो।'),
                 ('Logon ke liye likho, *Google* ke liye nahi.', 'लोगों के लिए लिखो, गूगल के लिए नहीं।'),
                 ('Yahi har update me *bachata* hai.', 'यही हर अपडेट में बचाता है।'),
                 ('Jo page sach me *madad* kare, wahi upar jayega.', 'जो पेज सच में मदद करे, वही ऊपर जाएगा।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SEO'},
             'lines': [
                 ('Free website *check* chahiye?', 'फ़्री वेबसाइट चेक चाहिए?'),
                 ('Comment me *SEO* likho,', 'कमेंट में एसईओ लिखो,'),
                 ('aur *follow* karo,', 'और फ़ॉलो करो,'),
                 ('Social Partner Digital ko!', 'सोशल पार्टनर डिजिटल को!'),
             ]},
        ],
    },
]

# ── Request: YouTube link (AI Shorts from long video) ──────────────
REELS += [
    # 26 ────────────────────────────────────────────────────────────
    {
        'id': 'yt-ai-shorts-hindi',
        'title': 'YouTube AI Shorts (Hindi)',
        'sections': [
            {'label': 'bada update', 'graphic': {'kind': 'title', 'kicker': 'YOUTUBE STUDIO · AI SHORTS', 'big': 'Shorts ab\n*YouTube banayega*', 'sub': 'Aapki long video se, Hindi me bhi'},
             'lines': [
                 ('Shorts banane me *ghante* lagte hain?', 'शॉर्ट्स बनाने में घंटे लगते हैं?'),
                 ('Ab YouTube khud aapki *long video* se Shorts nikalega.', 'अब यूट्यूब ख़ुद आपकी लॉन्ग वीडियो से शॉर्ट्स निकालेगा।'),
                 ('Aur ye *India* me, *Hindi* me bhi chalta hai.', 'और ये इंडिया में, हिंदी में भी चलता है।'),
             ]},
            {'label': '01 · kya hai', 'graphic': {'kind': 'cards', 'cards': [
                {'top': 'AI', 'title': 'Best moment chunta'}, {'top': '9:16', 'title': 'Vertical crop'}, {'top': 'CC', 'title': 'Captions'},
            ], 'nextLine': 1},
             'lines': [
                 ('YouTube Studio ka *clips tool* ab Shorts banata hai.', 'यूट्यूब स्टूडियो का क्लिप्स टूल अब शॉर्ट्स बनाता है।'),
                 ('AI aapki video ke *best moments* suggest karta hai.', 'एआई आपकी वीडियो के बेस्ट मोमेंट्स सजेस्ट करता है।'),
                 ('Horizontal video ko *vertical* me badalta hai.', 'हॉरिज़ॉन्टल वीडियो को वर्टिकल में बदलता है।'),
                 ('Aur *captions* bhi check kar sakte ho.', 'और कैप्शन्स भी चेक कर सकते हो।'),
             ]},
            {'label': '02 · kahan', 'graphic': {'kind': 'checklist', 'title': 'AI suggestions *kahan*?', 'items': [
                {'text': 'India samet 10 desh', 'ok': True, 'line': 1},
                {'text': 'Hindi + English + 5 aur bhasha', 'ok': True, 'line': 2},
                {'text': 'Shorts 3 minute tak', 'ok': True, 'line': 3},
            ]},
             'lines': [
                 ('AI suggestions abhi *har jagah* nahi hain.', 'एआई सजेशन्स अभी हर जगह नहीं हैं।'),
                 ('Lekin *India* list me hai.', 'लेकिन इंडिया लिस्ट में है।'),
                 ('Aur *Hindi* video pe bhi kaam karta hai.', 'और हिंदी वीडियो पे भी काम करता है।'),
                 ('Short *3 minute* tak lamba ho sakta hai.', 'शॉर्ट तीन मिनट तक लंबा हो सकता है।'),
             ]},
            {'label': '03 · kaise', 'graphic': {'kind': 'cards', 'cards': [{'top': 'STEP 1', 'title': 'Studio me long video'}, {'top': 'STEP 2', 'title': 'Left menu: Shorts'}, {'top': 'STEP 3', 'title': 'AI pick + publish'}], 'nextLine': 1},
             'lines': [
                 ('Kaise use karein?', 'कैसे यूज़ करें?'),
                 ('YouTube Studio me apni *long video* kholo.', 'यूट्यूब स्टूडियो में अपनी लॉन्ग वीडियो खोलो।'),
                 ('Left menu me *Shorts* pe jao.', 'लेफ़्ट मेन्यू में शॉर्ट्स पे जाओ।'),
                 ('AI ke *suggestions* dekho, pasand wala chuno.', 'एआई के सजेशन्स देखो, पसंद वाला चुनो।'),
                 ('Crop aur *captions* check karo, phir publish.', 'क्रॉप और कैप्शन्स चेक करो, फिर पब्लिश।'),
             ]},
            {'label': '04 · fayda', 'graphic': {'kind': 'compare', 'left': {'label': 'Pehle', 'value': 'Editor + ghante', 'ok': False}, 'right': {'label': 'Ab', 'value': 'Studio me minute', 'ok': True}},
             'lines': [
                 ('Fayda kya hai?', 'फ़ायदा क्या है?'),
                 ('Ek video se *kai* Shorts, bina editor ke.', 'एक वीडियो से कई शॉर्ट्स, बिना एडिटर के।'),
                 ('Short pe aapki *long video* ka link bhi judta hai.', 'शॉर्ट पे आपकी लॉन्ग वीडियो का लिंक भी जुड़ता है।'),
                 ('Yaani Shorts dekhne wale *poori video* tak aate hain.', 'यानी शॉर्ट्स देखने वाले पूरी वीडियो तक आते हैं।'),
             ]},
            {'label': '05 · dhyan do', 'graphic': {'kind': 'checklist', 'title': 'AI pe *aankh band* mat karo', 'items': [
                {'text': 'Pehle 2 second me hook', 'ok': True, 'line': 1},
                {'text': 'Captions ki spelling check', 'ok': True, 'line': 2},
                {'text': 'Adhoori baat pe cut nahi', 'ok': False, 'line': 3},
            ]},
             'lines': [
                 ('Lekin AI pe *aankh band* karke bharosa mat karo.', 'लेकिन एआई पे आँख बंद करके भरोसा मत करो।'),
                 ('Pehle *do second* me hook hona chahiye.', 'पहले दो सेकंड में हुक होना चाहिए।'),
                 ('Hindi captions ki *spelling* check karo.', 'हिंदी कैप्शन्स की स्पेलिंग चेक करो।'),
                 ('Aur baat *adhoori* pe cut na ho.', 'और बात अधूरी पे कट न हो।'),
             ]},
            {'label': '06 · tip', 'graphic': {'kind': 'chat', 'who': 'Mera tip', 'text': 'Har long video se 3 Shorts: ek hook, ek tip, ek result. Har din ek post karo.', 'note': 'Is hafte try karo'},
             'lines': [
                 ('Mera tip?', 'मेरा टिप?'),
                 ('Har long video se *teen* Shorts nikalo.', 'हर लॉन्ग वीडियो से तीन शॉर्ट्स निकालो।'),
                 ('Ek *hook*, ek *tip*, ek *result*.', 'एक हुक, एक टिप, एक रिज़ल्ट।'),
                 ('Aur har din *ek* post karo.', 'और हर दिन एक पोस्ट करो।'),
             ]},
            {'label': 'comment karo', 'graphic': {'kind': 'cta', 'mode': 'comment', 'word': 'SHORTS'},
             'lines': [
                 ('Aapko ye option *dikha*?', 'आपको ये ऑप्शन दिखा?'),
                 ('Comment me *SHORTS* likho,', 'कमेंट में शॉर्ट्स लिखो,'),
                 ('aur *follow* karo,', 'और फ़ॉलो करो,'),
                 ('YouTube growth ke liye!', 'यूट्यूब ग्रोथ के लिए!'),
             ]},
        ],
    },
]
