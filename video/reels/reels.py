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
    # 11 ─────────────────────────────────────────────────────────────
    {
        'id': 'spd-yt-growth',
        'title': 'Social Partner Digital · YouTube growth',
        'brand': {'name': 'SOCIAL PARTNER DIGITAL', 'handle': 'Social Partner Digital'},
        'sections': [
            {'label': 'deadline', 'graphic': {'kind': 'number', 'label': 'WATCH HOURS · naye channels', 'from': '4,000', 'to': '8,000', 'badge': '1 FEB 2027', 'switchLine': 2},
             'lines': [
                 ('Monetization ka *target* double hone wala hai.', 'मॉनेटाइज़ेशन का टारगेट डबल होने वाला है।'),
                 ('1 Feb 2027 se naye channels ko', 'एक फ़रवरी, दो हज़ार सत्ताईस से नए चैनल्स को'),
                 ('4,000 nahi, *8,000* ghante chahiye.', 'चार हज़ार नहीं, आठ हज़ार घंटे चाहिए।'),
             ]},
            {'label': '01 · galti', 'graphic': {'kind': 'checklist', 'title': 'Fake watch time ka nateeja', 'items': [
                {'text': 'Watch time hata diya jata hai', 'ok': False, 'line': 1},
                {'text': 'Monetization reject', 'ok': False, 'line': 1},
                {'text': 'Channel ban ka risk', 'ok': False, 'line': 2},
            ]},
             'lines': [
                 ('Jaldi me log *fake watch time* khareedte hain.', 'जल्दी में लोग फ़ेक वॉच टाइम ख़रीदते हैं।'),
                 ('YouTube use pakad ke *hata deta* hai,', 'यूट्यूब उसे पकड़ के हटा देता है,'),
                 ('aur channel *ban* bhi ho sakta hai.', 'और चैनल बैन भी हो सकता है।'),
             ]},
            {'label': '02 · tareeka', 'graphic': {'kind': 'checklist', 'title': 'Social Partner Digital karega', 'items': [
                {'text': 'SEO · title · thumbnail', 'ok': True, 'line': 2},
                {'text': 'Content plan', 'ok': True, 'line': 3},
                {'text': 'YouTube Ads promotion', 'ok': True, 'line': 3},
                {'text': 'Asli viewers = asli watch time', 'ok': True, 'line': 4},
            ]},
             'lines': [
                 ('Isliye *Social Partner Digital*', 'इसलिए सोशल पार्टनर डिजिटल'),
                 ('channel *sahi tareeke* se badhata hai.', 'चैनल सही तरीक़े से बढ़ाता है।'),
                 ('SEO, title aur *thumbnail*,', 'एसईओ, टाइटल और थंबनेल,'),
                 ('*content plan* aur YouTube Ads,', 'कंटेंट प्लान और यूट्यूब ऐड्स,'),
                 ('taaki *asli viewers* aayein.', 'ताकि असली व्यूअर्स आएँ।'),
             ]},
            {'label': 'abhi', 'graphic': {'kind': 'title', 'kicker': '1 FEB 2027 SE PEHLE', 'big': 'Deadline se\n*pehle* shuru', 'sub': 'Abhi 4,000 hours ka rule chal raha hai'},
             'lines': [
                 ('Deadline se *pehle* shuru karo.', 'डेडलाइन से पहले शुरू करो।'),
             ]},
            {'label': 'contact', 'graphic': {'kind': 'cta', 'mode': 'message', 'word': '6239389580', 'pill': 'Social Partner Digital'},
             'lines': [
                 ('Abhi *message* karo', 'अभी मैसेज करो'),
                 ('*6239389580*', 'छह दो तीन नौ, तीन आठ नौ, पाँच आठ शून्य।'),
                 ('Social Partner *Digital*.', 'सोशल पार्टनर डिजिटल।'),
             ]},
        ],
    },
]
