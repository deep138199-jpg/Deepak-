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
