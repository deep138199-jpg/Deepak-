"""AI tips, tricks & tools reels in the dark TipReel style: only the logo, no offer.

Source for the AI-music line: TechCrunch, 5 Dec 2026
https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/
Instagram AI label (secondary, hedged): https://postd.ai/blog/news/instagram-new-features-december-2026
"""

OUTRO = {'label': 'Follow', 'graphic': {'kind': 'logo'},
         'lines': [('ऐसी ही *AI tips* के लिए, _follow_ करो।', 'ऐसी ही ए आई टिप्स के लिए, फ़ॉलो करो।')]}

AI_TIPS = [
    {
        'id': 'ai-prompt-formula',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': 'AI prompt formula',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🤖', 'big': 'AI का जवाब\n*बेकार* आता है?', 'sub': 'सवाल = Prompt', 'subLine': 1},
             'lines': [
                 ('AI से पूछते हो, और जवाब *बेकार* आता है?', 'ए आई से पूछते हो, और जवाब बेकार आता है?'),
                 ('गलती AI की नहीं, _सवाल_ की है।', 'ग़लती ए आई की नहीं, सवाल की है।'),
             ]},
            {'label': 'Formula', 'graphic': {'kind': 'formula', 'title': '4 step *formula*', 'items': [['Role', 'AI कौन बने'], ['Task', 'क्या करना है'], ['Detail', 'किसके लिए, कैसा'], ['Format', 'जवाब किस रूप में']], 'itemLines': [0, 1, 2, 3]},
             'lines': [
                 ('पहला, *Role*: AI को बताओ, वो कौन है।', 'पहला, रोल: ए आई को बताओ, वो कौन है।'),
                 ('दूसरा, *Task*: क्या करना है।', 'दूसरा, टास्क: क्या करना है।'),
                 ('तीसरा, *Detail*: किसके लिए, कैसा।', 'तीसरा, डिटेल: किसके लिए, कैसा।'),
                 ('और चौथा, *Format*: जवाब किस रूप में चाहिए।', 'और चौथा, फ़ॉर्मेट: जवाब किस रूप में चाहिए।'),
             ]},
            {'label': 'Example', 'graphic': {'kind': 'prompt', 'label': 'Example prompt', 'text': 'तुम एक Instagram expert हो। मेरी Punjabi song reel के लिए 5 hooks लिखो, एक-एक line में।', 'typeLine': 0, 'typeEnd': 1, 'reply': '✅ 5 hooks, एक-एक line में, *ready*!', 'replyLine': 2},
             'lines': [
                 ('जैसे: तुम एक *Instagram expert* हो,', 'जैसे: तुम एक इंस्टाग्राम एक्सपर्ट हो,'),
                 ('मेरी Punjabi song reel के लिए, _5 hooks_ लिखो, एक-एक line में।', 'मेरी पंजाबी सॉन्ग रील के लिए, पाँच हुक्स लिखो, एक-एक लाइन में।'),
                 ('अब जवाब आएगा, *बिल्कुल काम का*।', 'अब जवाब आएगा, बिल्कुल काम का।'),
             ]},
            {'label': 'Bonus', 'graphic': {'kind': 'tip', 'n': 5, 'big': '★', 'tag': 'BONUS TIP', 'icon': '🔁', 'title': 'जवाब *पसंद नहीं* आया?', 'sub': 'बोलो: “और छोटा करो” या “और मज़ेदार बनाओ”', 'subLine': 1},
             'lines': [
                 ('Bonus tip: जवाब पसंद नहीं आया?', 'बोनस टिप: जवाब पसंद नहीं आया?'),
                 ('तो बोलो, *और छोटा करो*, या _और मज़ेदार बनाओ_।', 'तो बोलो, और छोटा करो, या और मज़ेदार बनाओ।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'ai-tools-5',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': '5 AI tools for creators',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🧰', 'big': 'Creators के लिए\n*5 AI tools*'},
             'lines': [('Creator हो? ये *5 AI tools* save कर लो!', 'क्रिएटर हो? ये पाँच ए आई टूल्स, सेव कर लो!')]},
            {'label': 'ChatGPT', 'graphic': {'kind': 'tool', 'n': 1, 'name': 'ChatGPT / *Gemini*', 'mono': 'AI', 'color': '#10B981', 'color2': '#2563EB', 'icon': '✍️', 'use': 'Script, hooks, *captions* के ideas'},
             'lines': [
                 ('पहला: *ChatGPT* या Gemini,', 'पहला: चैट जी पी टी, या जेमिनाई,'),
                 ('script, hooks और captions के _ideas_ के लिए।', 'स्क्रिप्ट, हुक्स और कैप्शन्स के आइडियाज़ के लिए।'),
             ]},
            {'label': 'Canva', 'graphic': {'kind': 'tool', 'n': 2, 'name': '*Canva*', 'mono': 'C', 'color': '#06B6D4', 'color2': '#7C3AED', 'icon': '🖼️', 'use': 'AI से *thumbnail* और posters'},
             'lines': [
                 ('दूसरा: *Canva*,', 'दूसरा: कैनवा,'),
                 ('AI से _thumbnail_ और posters, मिनटों में।', 'ए आई से थंबनेल और पोस्टर्स, मिनटों में।'),
             ]},
            {'label': 'CapCut', 'graphic': {'kind': 'tool', 'n': 3, 'name': '*CapCut*', 'mono': 'CC', 'color': '#111827', 'color2': '#4B5563', 'icon': '💬', 'use': 'Reels पे *auto captions*'},
             'lines': [
                 ('तीसरा: *CapCut*,', 'तीसरा: कैपकट,'),
                 ('reels पे _auto captions_, एक click में।', 'रील्स पे ऑटो कैप्शन्स, एक क्लिक में।'),
             ]},
            {'label': 'Adobe Podcast', 'graphic': {'kind': 'tool', 'n': 4, 'name': 'Adobe *Podcast*', 'mono': 'Ap', 'color': '#EF4444', 'color2': '#9333EA', 'icon': '🎙️', 'use': 'Recording से *शोर* हटाओ'},
             'lines': [
                 ('चौथा: *Adobe Podcast*,', 'चौथा: अडोबी पॉडकास्ट,'),
                 ('फ़ोन की recording से _शोर_ हटाओ, आवाज़ साफ़ करो।', 'फ़ोन की रिकॉर्डिंग से शोर हटाओ, आवाज़ साफ़ करो।'),
             ]},
            {'label': 'ElevenLabs', 'graphic': {'kind': 'tool', 'n': 5, 'name': '*ElevenLabs*', 'mono': 'XI', 'color': '#F59E0B', 'color2': '#DB2777', 'icon': '🔊', 'use': 'AI *voiceover*, कई भाषाओं में'},
             'lines': [
                 ('पाँचवाँ: *ElevenLabs*,', 'पाँचवाँ: इलेवन लैब्स,'),
                 ('AI _voiceover_, कई भाषाओं में।', 'ए आई वॉइसओवर, कई भाषाओं में।'),
             ]},
            {'label': 'Recap', 'graphic': {'kind': 'tools', 'title': 'Save करो *ये list*', 'items': [
                {'mono': 'AI', 'color': '#10B981', 'color2': '#2563EB', 'short': 'ChatGPT', 'job': 'Script'},
                {'mono': 'C', 'color': '#06B6D4', 'color2': '#7C3AED', 'short': 'Canva', 'job': 'Design'},
                {'mono': 'CC', 'color': '#111827', 'color2': '#4B5563', 'short': 'CapCut', 'job': 'Captions'},
                {'mono': 'Ap', 'color': '#EF4444', 'color2': '#9333EA', 'short': 'Adobe Podcast', 'job': 'आवाज़'},
                {'mono': 'XI', 'color': '#F59E0B', 'color2': '#DB2777', 'short': 'ElevenLabs', 'job': 'Voiceover'},
            ]},
             'lines': [
                 ('Script, design, captions, आवाज़, voiceover,', 'स्क्रिप्ट, डिज़ाइन, कैप्शन्स, आवाज़, वॉइसओवर,'),
                 ('*सब कुछ* AI से आसान।', 'सब कुछ, ए आई से आसान।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'ai-repurpose',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': 'AI trick: 1 video se 10 posts',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '♻️', 'big': '1 video से\n*10 posts*', 'sub': 'AI trick', 'subLine': 1},
             'lines': [
                 ('एक video से, *10 posts* कैसे बनाएँ?', 'एक वीडियो से, दस पोस्ट्स कैसे बनाएँ?'),
                 ('ये है AI _trick_!', 'ये है ए आई ट्रिक!'),
             ]},
            {'label': 'Step 1', 'graphic': {'kind': 'tip', 'n': 1, 'tag': 'STEP 01', 'icon': '📝', 'title': 'Video का *transcript* निकालो', 'sub': 'यानी video में बोला गया पूरा text', 'subLine': 0},
             'lines': [('पहला: video का *transcript*, यानी पूरा text निकालो।', 'पहला: वीडियो का ट्रांसक्रिप्ट, यानी पूरा टेक्स्ट निकालो।')]},
            {'label': 'Step 2', 'graphic': {'kind': 'prompt', 'label': 'STEP 02 · AI को दो', 'text': 'ये मेरी video का text है। इससे 5 short ideas, 3 captions और 2 thumbnail titles बनाओ।', 'typeLine': 0, 'typeEnd': 1, 'reply': '✅ 5 Shorts · 3 captions · 2 titles', 'replyLine': 2},
             'lines': [
                 ('फिर AI को दो, और लिखो:', 'फिर ए आई को दो, और लिखो:'),
                 ('इससे _5 short ideas_, 3 captions, और 2 thumbnail titles बनाओ।', 'इससे पाँच शॉर्ट आइडियाज़, तीन कैप्शन्स, और दो थंबनेल टाइटल्स बनाओ।'),
                 ('और बस, *10 posts* ready!', 'और बस, दस पोस्ट्स रेडी!'),
             ]},
            {'label': 'Result', 'graphic': {'kind': 'flow', 'center': ['🎬', '1 Video'], 'items': [['✂️', '5 Shorts'], ['💬', '3 Captions'], ['🖼️', '2 Thumbnails']], 'itemLines': [0, 1, 1]},
             'lines': [
                 ('एक video, पाँच *Shorts*,', 'एक वीडियो, पाँच शॉर्ट्स,'),
                 ('तीन _captions_, दो thumbnails।', 'तीन कैप्शन्स, दो थंबनेल्स।'),
                 ('मेहनत *एक बार*, content पूरे हफ़्ते का।', 'मेहनत एक बार, कंटेंट पूरे हफ़्ते का।'),
             ]},
            {'label': 'Pro tip', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'PRO TIP', 'icon': '✍️', 'title': 'AI का text, *अपने अंदाज़* में', 'sub': 'Copy-paste नहीं, edit करके post करो', 'subLine': 1},
             'lines': [
                 ('Pro tip: AI का लिखा, सीधा *copy* मत करो,', 'प्रो टिप: ए आई का लिखा, सीधा कॉपी मत करो,'),
                 ('_अपने अंदाज़_ में edit करके post करो।', 'अपने अंदाज़ में एडिट करके पोस्ट करो।'),
             ]},
            OUTRO,
        ],
    },
]

AI_TIPS += [
    {
        'id': 'ai-thumbnail',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': 'AI thumbnail tips',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🖼️', 'big': 'Thumbnail पे\n*click* नहीं आते?', 'sub': 'AI से 3 tips', 'subLine': 1},
             'lines': [
                 ('Thumbnail पे *click* नहीं आते?', 'थंबनेल पे क्लिक नहीं आते?'),
                 ('AI से ये _3 tips_ आज़माओ।', 'ए आई से ये तीन टिप्स आज़माओ।'),
             ]},
            {'label': 'Tip 1', 'graphic': {'kind': 'prompt', 'label': 'TIP 01 · AI से ideas', 'text': 'मेरी video का title है: "पहली बार गाँव में shoot"। इसके लिए 5 thumbnail ideas दो, 4 शब्द से कम text के साथ।', 'typeLine': 0, 'typeEnd': 1, 'reply': '✅ 5 thumbnail ideas ready', 'replyLine': 2},
             'lines': [
                 ('पहला: AI से *5 thumbnail ideas* लो,', 'पहला: ए आई से पाँच थंबनेल आइडियाज़ लो,'),
                 ('बोलो, _चार शब्द_ से कम text के साथ।', 'बोलो, चार शब्द से कम टेक्स्ट के साथ।'),
                 ('फिर जो सबसे अलग लगे, *वो चुनो*।', 'फिर जो सबसे अलग लगे, वो चुनो।'),
             ]},
            {'label': 'Tip 2', 'graphic': {'kind': 'tip', 'n': 2, 'icon': '😮', 'title': 'बड़ा *चेहरा*, कम text', 'sub': 'Phone पे thumbnail छोटा दिखता है: 3-4 शब्द काफ़ी', 'subLine': 1},
             'lines': [
                 ('दूसरा: बड़ा *चेहरा*, और कम text।', 'दूसरा: बड़ा चेहरा, और कम टेक्स्ट।'),
                 ('क्योंकि लोग _phone_ पे देखते हैं, जहाँ thumbnail छोटा दिखता है।', 'क्योंकि लोग फ़ोन पे देखते हैं, जहाँ थंबनेल छोटा दिखता है।'),
             ]},
            {'label': 'Tip 3', 'graphic': {'kind': 'flow', 'center': ['🎬', '1 Video'], 'items': [['1️⃣', 'Version 1'], ['2️⃣', 'Version 2'], ['3️⃣', 'Version 3']], 'itemLines': [0, 0, 1]},
             'lines': [
                 ('तीसरा: YouTube पे, एक video के *3 thumbnails* test करो,', 'तीसरा: यूट्यूब पे, एक वीडियो के तीन थंबनेल्स टेस्ट करो,'),
                 ('और देखो, कौन सा _ज़्यादा_ चलता है।', 'और देखो, कौन सा ज़्यादा चलता है।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'ai-hooks',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': 'AI se reel hooks',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '⏱️', 'big': 'पहले *3 सेकंड*\nमें पकड़ो', 'sub': 'Hook = पहली line', 'subLine': 1},
             'lines': [
                 ('Reel के पहले *3 सेकंड*, सबसे ज़रूरी।', 'रील के पहले तीन सेकंड, सबसे ज़रूरी।'),
                 ('यहीं लोग _scroll_ करते हैं, या रुकते हैं।', 'यहीं लोग स्क्रॉल करते हैं, या रुकते हैं।'),
             ]},
            {'label': 'Prompt', 'graphic': {'kind': 'prompt', 'label': 'AI से hooks लो', 'text': 'मेरी reel का topic है: गाँव का देसी खाना। इसके लिए 10 hooks दो, हर hook 8 शब्द से छोटा।', 'typeLine': 0, 'typeEnd': 1, 'reply': '✅ 10 hooks ready', 'replyLine': 2},
             'lines': [
                 ('AI को topic बताओ, और *10 hooks* माँगो,', 'ए आई को टॉपिक बताओ, और दस हुक्स माँगो,'),
                 ('हर hook, _आठ शब्द_ से छोटा।', 'हर हुक, आठ शब्द से छोटा।'),
                 ('बस मिनटों में, *10 hooks* तैयार!', 'बस मिनटों में, दस हुक्स तैयार!'),
             ]},
            {'label': '4 तरह', 'graphic': {'kind': 'formula', 'title': '4 तरह के *hooks*', 'items': [['सवाल', '“क्या आप जानते हो…?”'], ['Shock', 'चौंकाने वाली बात'], ['वादा', '“अंत तक देखो…”'], ['Story', '“कल मेरे साथ…”']], 'itemLines': [0, 1, 2, 3]},
             'lines': [
                 ('चार तरह के hooks: *सवाल*,', 'चार तरह के हुक्स: सवाल,'),
                 ('चौंकाने वाली _बात_,', 'चौंकाने वाली बात,'),
                 ('कोई *वादा*,', 'कोई वादा,'),
                 ('या छोटी सी _story_।', 'या छोटी सी स्टोरी।'),
             ]},
            {'label': 'Pro tip', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'PRO TIP', 'icon': '🎯', 'title': 'Hook *सच्चा* रखो', 'sub': 'जो वादा करो, वो reel में दिखाओ', 'subLine': 1},
             'lines': [
                 ('Pro tip: hook *सच्चा* रखो,', 'प्रो टिप: हुक सच्चा रखो,'),
                 ('जो वादा करो, वो _reel_ में दिखाओ।', 'जो वादा करो, वो रील में दिखाओ।'),
             ]},
            OUTRO,
        ],
    },
    {
        'id': 'ai-mistakes',
        'style': 'dark', 'theme': 'light', 'plain': True,
        'title': 'AI use karte 3 galtiyan',
        'sections': [
            {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🚫', 'big': 'AI use करते वक्त\n*3 गलतियाँ*'},
             'lines': [('AI use करते वक्त, ये *3 गलतियाँ* मत करना!', 'ए आई यूज़ करते वक़्त, ये तीन ग़लतियाँ मत करना!')]},
            {'label': 'गलती 1', 'graphic': {'kind': 'tip', 'n': 1, 'tag': 'गलती 01', 'icon': '📋', 'title': 'सीधा *copy-paste*', 'sub': 'AI का लिखा, अपने अंदाज़ में बदलो', 'subLine': 1},
             'lines': [
                 ('पहली गलती: सीधा *copy-paste*।', 'पहली ग़लती: सीधा कॉपी पेस्ट।'),
                 ('सबका content एक जैसा लगेगा, _अपना अंदाज़_ डालो।', 'सबका कंटेंट एक जैसा लगेगा, अपना अंदाज़ डालो।'),
             ]},
            {'label': 'गलती 2', 'graphic': {'kind': 'tip', 'n': 2, 'tag': 'गलती 02', 'icon': '🔍', 'title': 'Facts *check* नहीं करना', 'sub': 'AI कभी-कभी गलत जानकारी भी दे देता है', 'subLine': 1},
             'lines': [
                 ('दूसरी गलती: facts *check* नहीं करना।', 'दूसरी ग़लती: फ़ैक्ट्स चेक नहीं करना।'),
                 ('AI कभी-कभी, _गलत_ जानकारी भी दे देता है।', 'ए आई कभी-कभी, ग़लत जानकारी भी दे देता है।'),
             ]},
            {'label': 'गलती 3', 'graphic': {'kind': 'warn', 'title': '*Private* जानकारी डालना', 'text': 'Password, OTP, bank details: कभी नहीं', 'textLine': 1, 'line': 0},
             'lines': [
                 ('तीसरी और सबसे बड़ी गलती: *private* जानकारी डालना।', 'तीसरी और सबसे बड़ी ग़लती: प्राइवेट जानकारी डालना।'),
                 ('Password, _OTP_, bank details, कभी भी नहीं!', 'पासवर्ड, ओ टी पी, बैंक डिटेल्स, कभी भी नहीं!'),
             ]},
            {'label': 'याद रखो', 'graphic': {'kind': 'list', 'title': 'याद *रखो*', 'items': [['✍️', 'अपना अंदाज़'], ['🔍', 'Facts check'], ['🔒', 'Private बातें private']], 'itemLines': [0, 0, 1]},
             'lines': [
                 ('तो याद रखो: अपना *अंदाज़*, facts _check_,', 'तो याद रखो: अपना अंदाज़, फ़ैक्ट्स चेक,'),
                 ('और private बातें, *private*।', 'और प्राइवेट बातें, प्राइवेट।'),
             ]},
            OUTRO,
        ],
    },
]
