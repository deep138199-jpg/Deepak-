"""Trending creator news (researched 20 Dec 2026), red & white TipReel style, logo only.

Sources (secondary, hence "रिपोर्ट्स के मुताबिक" where it matters):
- Instagram content protection: https://blog.gainapp.com/social-media-updates/
- YouTube Studio AI assistant on mobile: https://socialbee.com/blog/youtube-updates-news-features/
- YouTube Recap 2026 with trivia & fan badges: https://www.thebrief.news/en/standard/article/49045/youtube-launches-2026-video-and-music-recaps-adding-trivia-and-fan-badges
  and https://rollingout.com/2026/12/01/youtube-launches-recap-for-videos-music/
"""

OUTRO = {'label': 'Follow', 'graphic': {'kind': 'logo'},
         'lines': [('ऐसी ही *updates* के लिए, _follow_ करो।', 'ऐसी ही अपडेट्स के लिए, फ़ॉलो करो।')]}


def reel(id_, title, sections):
    return {'id': id_, 'style': 'dark', 'theme': 'light', 'plain': True, 'title': title, 'sections': sections + [OUTRO]}


TRENDS3 = [
    reel('trend-ig-protect', 'Instagram content protection', [
        {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🛡️', 'big': 'Reel *चोरी*\nहो गई?', 'sub': 'Instagram का नया tool', 'subLine': 1},
         'lines': [
             ('आपकी *reel* किसी ने चुरा के डाल दी?', 'आपकी रील, किसी ने चुरा के डाल दी?'),
             ('Instagram का _नया tool_ आ गया!', 'इंस्टाग्राम का नया टूल आ गया!'),
         ]},
        {'label': 'कैसे', 'graphic': {'kind': 'list', 'title': 'Content *Protection*', 'items': [['🔍', 'Reposts ढूंढता है'], ['🔔', 'आपको alert भेजता है'], ['✅', 'फ़ैसला आपका']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('रिपोर्ट्स के मुताबिक, ये आपकी original videos के *reposts* ढूंढता है,', 'रिपोर्ट्स के मुताबिक, ये आपकी ओरिजिनल वीडियोज़ के रीपोस्ट्स ढूंढता है,'),
             ('और आपको _alert_ भेजता है।', 'और आपको अलर्ट भेजता है।'),
             ('फिर आप *तय* करो, क्या करना है।', 'फिर आप तय करो, क्या करना है।'),
         ]},
        {'label': 'Options', 'graphic': {'kind': 'flow', 'center': ['🚨', 'Repost मिला'], 'items': [['⛔', 'Block'], ['🏷️', 'Original by'], ['👀', 'नज़र रखो']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('उसे *block* करो,', 'उसे ब्लॉक करो,'),
             ('उस पे _original by_ का label लगवाओ,', 'उस पे, ओरिजिनल बाय का लेबल लगवाओ,'),
             ('या बस *नज़र* रखो।', 'या बस नज़र रखो।'),
         ]},
        {'label': 'Pro tip', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'PRO TIP', 'icon': '💡', 'title': '*Original* content बनाओ', 'sub': 'ये tool आपकी अपनी videos को बचाता है', 'subLine': 1},
         'lines': [
             ('तो अब, *original* content बनाओ,', 'तो अब, ओरिजिनल कंटेंट बनाओ,'),
             ('आपकी मेहनत, _आपके नाम_।', 'आपकी मेहनत, आपके नाम।'),
         ]},
    ]),
    reel('trend-yt-studio-ai', 'YouTube Studio AI assistant', [
        {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🤖', 'big': 'YouTube Studio में\n*AI assistant*', 'sub': 'अब mobile पे', 'subLine': 1},
         'lines': [
             ('YouTube Studio का *AI assistant*,', 'यूट्यूब स्टूडियो का, एआई असिस्टेंट,'),
             ('अब _mobile app_ में भी!', 'अब मोबाइल ऐप में भी!'),
         ]},
        {'label': 'Features', 'graphic': {'kind': 'list', 'title': 'ये क्या *कर सकता है*?', 'items': [['🎙️', 'बोलकर सवाल पूछो'], ['🖼️', 'Image upload करो'], ['📊', 'Analytics आसान भाषा में']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('रिपोर्ट्स के मुताबिक, आप *बोलकर* सवाल पूछ सकते हो,', 'रिपोर्ट्स के मुताबिक, आप बोलकर सवाल पूछ सकते हो,'),
             ('_image_ भी upload कर सकते हो,', 'इमेज भी अपलोड कर सकते हो,'),
             ('और analytics, *आसान भाषा* में समझ सकते हो।', 'और एनालिटिक्स, आसान भाषा में समझ सकते हो।'),
         ]},
        {'label': 'Example', 'graphic': {'kind': 'prompt', 'label': 'ऐसे पूछो', 'text': 'मेरी पिछली video के views कम क्यों आए?', 'typeLine': 0, 'typeEnd': 0, 'reply': '📊 Analytics देखकर, आसान भाषा में जवाब', 'replyLine': 1},
         'lines': [
             ('जैसे पूछो: मेरी पिछली video के views *कम क्यों* आए?', 'जैसे पूछो: मेरी पिछली वीडियो के व्यूज़, कम क्यों आए?'),
             ('और जवाब, _आसान भाषा_ में।', 'और जवाब, आसान भाषा में।'),
         ]},
        {'label': 'ध्यान दें', 'graphic': {'kind': 'tip', 'n': 9, 'big': '!', 'tag': 'ध्यान दें', 'icon': '🌍', 'title': 'अभी *कुछ देशों* और भाषाओं में', 'sub': 'Studio app update करके check करो', 'subLine': 1},
         'lines': [
             ('ध्यान दें, AI suggestions अभी *कुछ देशों* और भाषाओं में ही हैं।', 'ध्यान दें, ए आई सजेशन्स अभी कुछ देशों और भाषाओं में ही हैं।'),
             ('अपना Studio app _update_ करके check करो।', 'अपना स्टूडियो ऐप अपडेट करके चेक करो।'),
         ]},
    ]),
    reel('trend-yt-recap', 'YouTube Recap 2026', [
        {'label': 'Hook', 'graphic': {'kind': 'hook', 'icon': '🎁', 'big': 'YouTube *Recap*\n2026 आ गया!', 'sub': 'पूरे साल का हिसाब', 'subLine': 1},
         'lines': [
             ('YouTube का *Recap 2026* आ गया!', 'यूट्यूब का, दो हज़ार छब्बीस वाला रीकैप, आ गया!'),
             ('आपने पूरे साल _क्या_ देखा, सब एक जगह।', 'आपने पूरे साल क्या देखा, सब एक जगह।'),
         ]},
        {'label': 'क्या है', 'graphic': {'kind': 'list', 'title': 'Recap में *क्या है*', 'items': [['🎵', 'Top गाने और artists'], ['📺', 'Favourite channels'], ['🧠', 'Trivia और fan badges']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('आपके top *गाने* और artists,', 'आपके टॉप गाने और आर्टिस्ट्स,'),
             ('favourite _channels_,', 'फ़ेवरेट चैनल्स,'),
             ('और इस बार, *trivia* और fan badges भी।', 'और इस बार, ट्रिविया और फ़ैन बैजेस भी।'),
         ]},
        {'label': 'Creators', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'CREATORS के लिए', 'icon': '🏆', 'title': '*Top fans* को पहचानो', 'sub': 'सबसे active viewers को top fan badge (रिपोर्ट्स के मुताबिक)', 'subLine': 1},
         'lines': [
             ('अब creators की बात: आपके सबसे active viewers को, *top fan* badge मिल सकता है।', 'अब क्रिएटर्स की बात: आपके सबसे एक्टिव दर्शकों को, टॉप फ़ैन बैज मिल सकता है।'),
             ('उन्हें _शुक्रिया_ कहो, रिश्ता मज़बूत करो।', 'उन्हें शुक्रिया कहो, रिश्ता मज़बूत करो।'),
         ]},
        {'label': 'Tip', 'graphic': {'kind': 'tip', 'n': 1, 'tag': 'TIP', 'big': '★', 'icon': '📲', 'title': 'अपना Recap *share* करो', 'sub': 'Story पे डालो, fans से पूछो: आपका top गाना?', 'subLine': 1},
         'lines': [
             ('Tip: अपना Recap story पे *share* करो,', 'टिप: अपना रीकैप, स्टोरी पे शेयर करो,'),
             ('और fans से पूछो, _आपका_ top गाना कौन सा?', 'और फ़ैन्स से पूछो, आपका टॉप गाना कौन सा?'),
         ]},
    ]),
]
