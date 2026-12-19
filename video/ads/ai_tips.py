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
