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

# ── AI / digital marketing / social media news (researched 20 Dec 2026) ──
# - WhatsApp Business API & general-purpose AI assistants from 14 Dec (via roundup citing CNET): https://goremy.ai/blog/articles/ai-news-this-week-2026-12-17
# - Google spam update 8-9 Dec, core update preannounced, PMax image extraction default from 4 Dec:
#   https://businessdaduk.com/2026/12/14/seo-ppc-digital-marketing-news-4-december-to-13-december-2026/ , https://cmemedia.com/digital-marketing-changes-december-2026/
# - Brandwatch 71% human-first: https://finance.yahoo.com/media-advertising/articles/human-first-content-tops-brandwatchs-150000512.html
# - Emplifi 55% increase Instagram investment: https://emplifi.io/resources/blog/social-media-marketing-trends-2027/
TRENDS3 += [
    reel('news-ai-whatsapp', 'WhatsApp AI assistants rule', [
        {'label': 'AI News', 'graphic': {'kind': 'hook', 'icon': '💬', 'big': 'WhatsApp पे\n*AI bots* पे रोक?', 'sub': 'AI News', 'subLine': 1},
         'lines': [
             ('WhatsApp पे *AI chatbots* को लेकर, बड़ा बदलाव!', 'व्हाट्सऐप पे, ए आई चैटबॉट्स को लेकर, बड़ा बदलाव!'),
             ('ये है आज की _AI news_।', 'ये है आज की, ए आई न्यूज़।'),
         ]},
        {'label': 'नियम', 'graphic': {'kind': 'tip', 'n': 9, 'big': '!', 'tag': 'NEWS', 'icon': '📅', 'title': '14 दिसंबर से *नया नियम*', 'sub': 'General-purpose AI assistants, WhatsApp Business API use नहीं कर सकते (रिपोर्ट्स के मुताबिक)', 'subLine': 1},
         'lines': [
             ('रिपोर्ट्स के मुताबिक, *14 दिसंबर* से,', 'रिपोर्ट्स के मुताबिक, चौदह दिसंबर से,'),
             ('general-purpose _AI assistants_, WhatsApp Business API use नहीं कर सकते।', 'जनरल पर्पज़ ए आई असिस्टेंट्स, व्हाट्सऐप बिज़नेस ए पी आई, यूज़ नहीं कर सकते।'),
         ]},
        {'label': 'Business', 'graphic': {'kind': 'list', 'title': 'Business वालों के लिए *मतलब*', 'items': [['🤖', 'WhatsApp पे AI bot है?'], ['📞', 'Provider से confirm करो'], ['📋', 'Backup plan तैयार रखो']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('अगर आपके business में, WhatsApp पे *AI bot* है,', 'अगर आपके बिज़नेस में, व्हाट्सऐप पे ए आई बॉट है,'),
             ('तो अपने _provider_ से confirm करो,', 'तो अपने प्रोवाइडर से कन्फ़र्म करो,'),
             ('और *backup plan* तैयार रखो।', 'और बैकअप प्लान तैयार रखो।'),
         ]},
    ]),
    reel('news-google-dec', 'Google December changes', [
        {'label': 'Marketing News', 'graphic': {'kind': 'hook', 'icon': '🔎', 'big': 'Google में\n*December के बदलाव*', 'sub': 'Digital Marketing News', 'subLine': 0},
         'lines': [('Digital marketing वालों, Google में *December के 3 बदलाव*!', 'डिजिटल मार्केटिंग वालों, गूगल में, दिसंबर के तीन बदलाव!')]},
        {'label': 'Spam', 'graphic': {'kind': 'tip', 'n': 1, 'icon': '🧹', 'title': '*Spam update* पूरा', 'sub': '8 से 9 दिसंबर, पूरी दुनिया में', 'subLine': 0},
         'lines': [
             ('पहला: Google का *spam update*, 8 और 9 दिसंबर को पूरा हुआ।', 'पहला: गूगल का स्पैम अपडेट, आठ और नौ दिसंबर को पूरा हुआ।'),
             ('अपनी website का _traffic_ check करो।', 'अपनी वेबसाइट का ट्रैफ़िक चेक करो।'),
         ]},
        {'label': 'Core', 'graphic': {'kind': 'tip', 'n': 2, 'icon': '📢', 'title': '*Core update* की पहले से खबर', 'sub': 'पहली बार पहले से announce, date अभी पक्की नहीं', 'subLine': 1},
         'lines': [
             ('दूसरा: December *core update*, Google ने पहली बार पहले से announce किया।', 'दूसरा: दिसंबर कोर अपडेट, गूगल ने पहली बार, पहले से अनाउंस किया।'),
             ('रिपोर्ट्स के मुताबिक, शुरू होने की _date_ अभी साफ़ नहीं।', 'रिपोर्ट्स के मुताबिक, शुरू होने की डेट, अभी साफ़ नहीं।'),
         ]},
        {'label': 'PMax', 'graphic': {'kind': 'tip', 'n': 3, 'icon': '🖼️', 'title': 'PMax में *image extraction* on', 'sub': 'नई Performance Max campaigns में default (4 Dec से)', 'subLine': 1},
         'lines': [
             ('तीसरा: नई *Performance Max* campaigns में,', 'तीसरा: नई परफ़ॉर्मेंस मैक्स कैंपेन्स में,'),
             ('image extraction अब _default on_ है। Settings check करो।', 'इमेज एक्सट्रैक्शन, अब डिफ़ॉल्ट ऑन है। सेटिंग्स चेक करो।'),
         ]},
    ]),
    reel('news-social-2027', 'Social media marketing 2027', [
        {'label': 'Reports', 'graphic': {'kind': 'hook', 'icon': '📈', 'big': '2027 की\n*social media* strategy', 'sub': 'Marketing Reports', 'subLine': 1},
         'lines': [
             ('2027 में social media पे *क्या चलेगा*?', 'दो हज़ार सत्ताईस में, सोशल मीडिया पे, क्या चलेगा?'),
             ('Reports ने _बता_ दिया।', 'रिपोर्ट्स ने बता दिया।'),
         ]},
        {'label': 'Human-first', 'graphic': {'kind': 'stat', 'value': 71, 'suffix': '%', 'label': 'Marketers: *human-first* content ही 2027 को shape करेगा', 'source': 'Brandwatch Digital Marketing Trends 2027', 'line': 0, 'labelLine': 1},
         'lines': [
             ('Brandwatch की report: *71% marketers* कहते हैं,', 'ब्रांडवॉच की रिपोर्ट: इकहत्तर प्रतिशत मार्केटर्स कहते हैं,'),
             ('2027 में _human-first_ content, यानी असली इंसानों वाला content चलेगा।', 'दो हज़ार सत्ताईस में, ह्यूमन फ़र्स्ट कंटेंट, यानी असली इंसानों वाला कंटेंट चलेगा।'),
         ]},
        {'label': 'Instagram', 'graphic': {'kind': 'stat', 'value': 55, 'suffix': '%', 'label': 'Marketers *Instagram* पे investment बढ़ाएँगे', 'source': 'Emplifi survey · 405 marketers', 'line': 0, 'labelLine': 1},
         'lines': [
             ('Emplifi के survey में, *55% marketers*,', 'एम्प्लिफ़ाई के सर्वे में, पचपन प्रतिशत मार्केटर्स,'),
             ('_Instagram_ पे investment बढ़ाने वाले हैं।', 'इंस्टाग्राम पे, इन्वेस्टमेंट बढ़ाने वाले हैं।'),
         ]},
        {'label': 'Action', 'graphic': {'kind': 'list', 'title': '2027 के लिए *करो ये*', 'items': [['🙋', 'चेहरा दिखाओ, असली बनो'], ['📸', 'Instagram पे focus'], ['🔎', 'Search के हिसाब से captions']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('तो: *चेहरा* दिखाओ, असली बनो,', 'तो: चेहरा दिखाओ, असली बनो,'),
             ('Instagram पे _focus_ करो,', 'इंस्टाग्राम पे फ़ोकस करो,'),
             ('और captions, *search* के हिसाब से लिखो।', 'और कैप्शन्स, सर्च के हिसाब से लिखो।'),
         ]},
    ]),
]

# ── Trending batch 3 (researched 20 Dec 2026) ──
# - Instagram "Museum of Ordinary Things" real-time microdrama: https://about.fb.com/news/2026/12/instagram-launches-a-real-time-microdrama-celebrating-the-connections-behind-creative-collaboration/
#   , https://ppc.land/instagrams-eight-episode-series-in-india-lets-commenters-steer-the-plot/
# - Canva x YouTube Shorts (16 Dec): https://www.socialsamosa.com/news-2/canva-partners-with-youtube-enable-direct-editing-publishing-of-shorts-12913637
#   , https://mb.com.ph/2026/12/17/canva-and-youtube-shorts-team-up-to-help-creators-grow-their-channels
# - Instagram trends India 2026: https://www.buzzincontent.com/insight/punch-to-spotify-wrapped-up-10-instagram-trends-that-kept-india-scrolling-in-2026-12898134
TRENDS3 += [
    reel('trend-ig-microdrama', 'Instagram comment microdrama', [
        {'label': 'Trending', 'graphic': {'kind': 'hook', 'icon': '🎬', 'big': 'Story *आप*\nतय करोगे!', 'sub': 'Instagram की नई microdrama', 'subLine': 1},
         'lines': [
             ('एक ऐसी series, जिसकी story *comments* तय करेंगे!', 'एक ऐसी सीरीज़, जिसकी स्टोरी, कमेंट्स तय करेंगे!'),
             ('Instagram ने India में, नई _microdrama_ शुरू की है।', 'इंस्टाग्राम ने इंडिया में, नई माइक्रोड्रामा शुरू की है।'),
         ]},
        {'label': 'क्या है', 'graphic': {'kind': 'list', 'title': 'Museum of *Ordinary Things*', 'items': [['📺', '8 episodes, real-time'], ['🎭', 'Creators खुद का role'], ['💬', 'Comments से आगे की story']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('नाम है, Museum of Ordinary Things, *आठ episodes* की series।', 'नाम है, म्यूज़ियम ऑफ़ ऑर्डिनरी थिंग्स, आठ एपिसोड्स की सीरीज़।'),
             ('इसमें creators, _खुद_ का ही role करते हैं।', 'इसमें क्रिएटर्स, ख़ुद का ही रोल करते हैं।'),
             ('और एक collab post पे आए *comments*, आगे की story की दिशा तय करते हैं।', 'और एक कोलैब पोस्ट पे आए कमेंट्स, आगे की स्टोरी की दिशा तय करते हैं।'),
         ]},
        {'label': 'ध्यान दें', 'graphic': {'kind': 'tip', 'n': 9, 'big': '!', 'tag': 'ध्यान दें', 'icon': '🗳️', 'title': 'ये *poll* नहीं है', 'sub': 'Comments दिशा देते हैं, plot पे voting नहीं (रिपोर्ट्स के मुताबिक)', 'subLine': 1},
         'lines': [
             ('पर ध्यान दें, ये कोई *poll* या voting नहीं है।', 'पर ध्यान दें, ये कोई पोल या वोटिंग नहीं है।'),
             ('रिपोर्ट्स के मुताबिक, comments बस _दिशा_ देते हैं।', 'रिपोर्ट्स के मुताबिक, कमेंट्स बस दिशा देते हैं।'),
         ]},
        {'label': 'Creators', 'graphic': {'kind': 'tip', 'n': 1, 'big': '★', 'tag': 'CREATORS के लिए', 'icon': '💡', 'title': 'अपनी *series* में try करो', 'sub': 'Part 1 डालो, पूछो: आगे क्या हो?', 'subLine': 1},
         'lines': [
             ('Creators, ये idea अपनी *reels* में try करो:', 'क्रिएटर्स, ये आइडिया अपनी रील्स में ट्राई करो:'),
             ('part one डालो, और पूछो, _आगे क्या हो_? Comments अपने आप बढ़ेंगे।', 'पार्ट वन डालो, और पूछो, आगे क्या हो? कमेंट्स अपने आप बढ़ेंगे।'),
         ]},
    ]),
    reel('trend-canva-shorts', 'Canva x YouTube Shorts', [
        {'label': 'Creator News', 'graphic': {'kind': 'hook', 'icon': '🎨', 'big': 'Canva से सीधा\n*YouTube Shorts*', 'sub': 'Creator News', 'subLine': 1},
         'lines': [
             ('अब *Canva* से, Shorts सीधा _publish_ करो!', 'अब कैनवा से, शॉर्ट्स, सीधा पब्लिश करो!'),
             ('Canva और YouTube की _नई partnership_।', 'कैनवा और यूट्यूब की, नई पार्टनरशिप।'),
         ]},
        {'label': 'Templates', 'graphic': {'kind': 'stat', 'value': 20, 'suffix': 'K+', 'label': 'Shorts के लिए *नए templates*', 'source': 'Canva · 16 Dec 2026', 'line': 0, 'labelLine': 1},
         'lines': [
             ('रिपोर्ट्स के मुताबिक, *बीस हज़ार* से ज़्यादा नए templates,', 'रिपोर्ट्स के मुताबिक, बीस हज़ार से ज़्यादा, नए टेम्पलेट्स,'),
             ('ये सब, सिर्फ़ _Shorts_ के लिए।', 'ये सब, सिर्फ़ शॉर्ट्स के लिए।'),
         ]},
        {'label': 'कैसे', 'graphic': {'kind': 'list', 'title': 'Steps *आसान*', 'items': [['📐', 'Shorts template चुनो'], ['✂️', 'Canva में edit करो'], ['🚀', 'वहीं से publish']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('Shorts का *template* चुनो,', 'शॉर्ट्स का टेम्पलेट चुनो,'),
             ('Canva में ही _edit_ करो,', 'कैनवा में ही एडिट करो,'),
             ('और वहीं से, सीधा *publish*।', 'और वहीं से, सीधा पब्लिश।'),
         ]},
        {'label': 'Music', 'graphic': {'kind': 'warn', 'icon': '⚠️', 'title': 'Music *license* check करो', 'text': 'Copyright claim से बचने के लिए terms पढ़ो', 'textLine': 1},
         'lines': [
             ('पर ध्यान दें, *music* लगाने से पहले,', 'पर ध्यान दें, म्यूज़िक लगाने से पहले,'),
             ('Canva की _license_ terms ज़रूर check करो।', 'कैनवा की लाइसेंस टर्म्स, ज़रूर चेक करो।'),
         ]},
    ]),
    reel('trend-ig-2026', 'Instagram trends 2026 India', [
        {'label': 'Year in Review', 'graphic': {'kind': 'hook', 'icon': '🔥', 'big': '2026 के\n*Instagram trends*', 'sub': 'India ने क्या देखा', 'subLine': 1},
         'lines': [
             ('2026 में, India ने Instagram पे *क्या देखा*?', 'दो हज़ार छब्बीस में, इंडिया ने इंस्टाग्राम पे क्या देखा?'),
             ('ये रहे साल के _बड़े trends_।', 'ये रहे साल के बड़े ट्रेंड्स।'),
         ]},
        {'label': 'Trend 1', 'graphic': {'kind': 'tip', 'n': 1, 'icon': '📷', 'title': '*2026 is the new 2016*', 'sub': 'पुरानी photos, दस साल बाद', 'subLine': 1},
         'lines': [
             ('पहला: *2026 is the new 2016*,', 'पहला: ट्वेंटी ट्वेंटी सिक्स इज़ द न्यू ट्वेंटी सिक्सटीन,'),
             ('लोगों ने दस साल पुरानी _photos_ निकालीं।', 'लोगों ने दस साल पुरानी फ़ोटोज़ निकालीं।'),
         ]},
        {'label': 'Trend 2', 'graphic': {'kind': 'tip', 'n': 2, 'icon': '🎞️', 'title': '*Microdramas*', 'sub': 'Episodes में story, reels पे', 'subLine': 1},
         'lines': [
             ('दूसरा: *microdramas*,', 'दूसरा: माइक्रोड्रामाज़,'),
             ('reels पे, _episodes_ में कहानियाँ।', 'रील्स पे, एपिसोड्स में कहानियाँ।'),
         ]},
        {'label': 'Trend 3', 'graphic': {'kind': 'tip', 'n': 3, 'icon': '🤖', 'title': '*AI vintage* photos', 'sub': '1980s look, Desi Batman जैसे AI edits', 'subLine': 1},
         'lines': [
             ('तीसरा: *AI photos*, जैसे eighties वाला vintage look,', 'तीसरा: ए आई फ़ोटोज़, जैसे एटीज़ वाला विंटेज लुक,'),
             ('और गलियों में घूमता _desi Batman_।', 'और गलियों में घूमता, देसी बैटमैन।'),
         ]},
        {'label': 'Lesson', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'LESSON', 'icon': '🙋', 'title': '*A day in my life*', 'sub': 'पूरे साल चलने वाला format', 'subLine': 1},
         'lines': [
             ('और जो पूरे साल चला: *a day in my life*।', 'और जो पूरे साल चला: अ डे इन माय लाइफ़।'),
             ('Trends आते जाते हैं, पर _असली_ content हमेशा चलता है।', 'ट्रेंड्स आते जाते हैं, पर असली कंटेंट हमेशा चलता है।'),
         ]},
    ]),
]

# ── Trending batch 4 (researched 21 Dec 2026) ──
# - YouTube India year-end 2026: https://blog.google/intl/en-in/products/platforms/the-great-indian-watch-along-how-shared-contexts-ruled-youtube-in-2026/
#   , https://routenote.com/radar/youtube-indias-top-10-songs-of-2026-span-six-different-languages/ , https://www.siasat.com/which-song-did-india-play-most-on-youtube-in-2026-top-10-list-3593431/
#   , https://openthemagazine.com/india/fifa-world-cup-beats-ipl-on-youtubes-trending-topics-list-in-india-in-2026
# - ChatGPT Voice uses GPT-Live by default from 11 Dec 2026: https://help.openai.com/en/articles/8400625-voice-mode , https://openai.com/index/introducing-gpt-live
# - Ask Studio thumbnails for older videos: https://ppc.land/youtubes-ask-studio-now-redraws-thumbnails-for-a-channels-old-videos/
TRENDS3 += [
    reel('trend-yt-india-2026', 'YouTube India 2026 songs', [
        {'label': 'Year End', 'graphic': {'kind': 'hook', 'icon': '🎵', 'big': '2026 में India ने\n*क्या सुना*?', 'sub': 'YouTube India year-end list', 'subLine': 1},
         'lines': [
             ('2026 में India ने YouTube पे *सबसे ज़्यादा* क्या सुना?', 'दो हज़ार छब्बीस में, इंडिया ने यूट्यूब पे, सबसे ज़्यादा क्या सुना?'),
             ('YouTube की _year-end list_ आ गई है।', 'यूट्यूब की, ईयर एंड लिस्ट आ गई है।'),
         ]},
        {'label': 'Top Songs', 'graphic': {'kind': 'list', 'title': 'Top *Songs* 2026', 'items': [['🥇', 'Shararat'], ['🥈', 'Gehra Hua'], ['🥉', 'Bairan']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('नंबर वन: *Shararat*,', 'नंबर वन: शरारत,'),
             ('नंबर टू: _Gehra Hua_,', 'नंबर टू: गहरा हुआ,'),
             ('और नंबर थ्री: *Bairan*।', 'और नंबर थ्री: बैरन।'),
         ]},
        {'label': 'Bairan', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'BAIRAN', 'icon': '🔥', 'title': 'Spotify India पे *नंबर 1*', 'sub': 'पहला हरियाणवी गाना जिसने ये किया (रिपोर्ट्स के मुताबिक)', 'subLine': 1},
         'lines': [
             ('और Bairan, रिपोर्ट्स के मुताबिक, Spotify India पे *नंबर वन* रहा,', 'और बैरन, रिपोर्ट्स के मुताबिक, स्पॉटिफ़ाई इंडिया पे, नंबर वन रहा,'),
             ('ऐसा करने वाला _पहला हरियाणवी_ गाना।', 'ऐसा करने वाला, पहला हरियाणवी गाना।'),
         ]},
        {'label': 'Singers', 'graphic': {'kind': 'tip', 'n': 1, 'big': '★', 'tag': 'SINGERS के लिए', 'icon': '📱', 'title': 'Shorts chart = *creations*', 'sub': 'जितने लोग आपके गाने पे Shorts बनाएँ, उतना ऊपर', 'subLine': 1},
         'lines': [
             ('Singers ध्यान दें: Shorts वाली list, *views* से नहीं,', 'सिंगर्स ध्यान दें: शॉर्ट्स वाली लिस्ट, व्यूज़ से नहीं,'),
             ('इस बात से बनती है कि, गाने पे कितने लोगों ने _Shorts_ बनाए।', 'इस बात से बनती है कि, गाने पे कितने लोगों ने शॉर्ट्स बनाए।'),
             ('तो गाने में एक *catchy hook* रखो, जिस पे लोग video बनाएँ।', 'तो गाने में, एक कैची हुक रखो, जिस पे लोग वीडियो बनाएँ।'),
         ]},
    ]),
    reel('trend-chatgpt-voice', 'ChatGPT GPT-Live voice', [
        {'label': 'AI News', 'graphic': {'kind': 'hook', 'icon': '🎙️', 'big': 'ChatGPT की\n*नई आवाज़*', 'sub': 'AI News', 'subLine': 1},
         'lines': [
             ('ChatGPT से अब, *बिल्कुल इंसान* की तरह बात करो!', 'चैट जी पी टी से अब, बिल्कुल इंसान की तरह बात करो!'),
             ('ये है आज की _AI news_।', 'ये है आज की, ए आई न्यूज़।'),
         ]},
        {'label': 'क्या बदला', 'graphic': {'kind': 'tip', 'n': 9, 'big': '!', 'tag': 'NEWS', 'icon': '🔁', 'title': 'Voice में अब *GPT-Live*', 'sub': '11 दिसंबर से default, पुराने voice modes हटे', 'subLine': 1},
         'lines': [
             ('OpenAI के मुताबिक, *11 दिसंबर* से, ChatGPT Voice में GPT-Live default है।', 'ओपन ए आई के मुताबिक, ग्यारह दिसंबर से, चैट जी पी टी वॉइस में, जी पी टी लाइव डिफ़ॉल्ट है।'),
             ('पुराने _voice modes_ अब नहीं चुन सकते।', 'पुराने वॉइस मोड्स, अब नहीं चुन सकते।'),
         ]},
        {'label': 'Use', 'graphic': {'kind': 'list', 'title': 'Creators *ऐसे use करो*', 'items': [['💡', 'बोलकर video ideas'], ['🗣️', 'Script की practice'], ['✍️', 'Caption के options']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('Creators, चलते-फिरते *video ideas* बोलकर निकालो,', 'क्रिएटर्स, चलते फिरते, वीडियो आइडियाज़, बोलकर निकालो,'),
             ('अपनी _script_ की practice करो,', 'अपनी स्क्रिप्ट की प्रैक्टिस करो,'),
             ('और *caption* के options पूछो।', 'और कैप्शन के ऑप्शन्स पूछो।'),
         ]},
        {'label': 'ध्यान दें', 'graphic': {'kind': 'tip', 'n': 9, 'big': '!', 'tag': 'ध्यान दें', 'icon': '📋', 'title': 'Limit *plan* पे depend', 'sub': 'Free में limited, Plus/Pro में ज़्यादा', 'subLine': 1},
         'lines': [
             ('ध्यान दें, free plan में *limited* access है,', 'ध्यान दें, फ़्री प्लान में, लिमिटेड एक्सेस है,'),
             ('Plus और Pro में _ज़्यादा_।', 'प्लस और प्रो में, ज़्यादा।'),
         ]},
    ]),
    reel('trend-yt-old-thumbs', 'Ask Studio old video thumbnails', [
        {'label': 'Creator News', 'graphic': {'kind': 'hook', 'icon': '🖼️', 'big': 'पुरानी videos को\n*नई जान*', 'sub': 'YouTube Ask Studio', 'subLine': 1},
         'lines': [
             ('आपकी *पुरानी videos*, फिर से चल सकती हैं!', 'आपकी पुरानी वीडियोज़, फिर से चल सकती हैं!'),
             ('YouTube का AI, अब _नए thumbnails_ बना रहा है।', 'यूट्यूब का ए आई, अब नए थंबनेल्स बना रहा है।'),
         ]},
        {'label': 'कैसे', 'graphic': {'kind': 'flow', 'center': ['🤖', 'Ask Studio'], 'items': [['🔎', 'Potential वाली videos'], ['🎨', 'नए thumbnails'], ['✅', 'आप चुनो']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('रिपोर्ट्स के मुताबिक, Ask Studio, ऐसी पुरानी videos *ढूंढता* है जिनमें potential है,', 'रिपोर्ट्स के मुताबिक, आस्क स्टूडियो, ऐसी पुरानी वीडियोज़ ढूंढता है, जिनमें पोटेंशियल है,'),
             ('उनके लिए _नए thumbnails_ बनाता है,', 'उनके लिए, नए थंबनेल्स बनाता है,'),
             ('और फ़ैसला *आपका*।', 'और फ़ैसला आपका।'),
         ]},
        {'label': 'कहाँ', 'graphic': {'kind': 'prompt', 'label': 'Desktop पे Ask Studio में', 'text': 'मेरी पुरानी videos के लिए नए thumbnails बनाओ', 'typeLine': 0, 'typeEnd': 0, 'reply': '🖼️ चुनी हुई videos के लिए नए thumbnail options', 'replyLine': 1},
         'lines': [
             ('Desktop पे *Ask Studio* खोलो, और एक लाइन में बोलो।', 'डेस्कटॉप पे, आस्क स्टूडियो खोलो, और एक लाइन में बोलो।'),
             ('अभी ये सिर्फ़ _eligible_ channels के लिए आ रहा है।', 'अभी ये सिर्फ़, एलिजिबल चैनल्स के लिए आ रहा है।'),
         ]},
        {'label': 'Tip', 'graphic': {'kind': 'tip', 'n': 1, 'big': '★', 'tag': 'TIP', 'icon': '💡', 'title': 'Tool नहीं? *Manual* करो', 'sub': 'Top 5 पुरानी videos का thumbnail खुद बदलो', 'subLine': 1},
         'lines': [
             ('Tool नहीं आया? तो *खुद* करो:', 'टूल नहीं आया? तो ख़ुद करो:'),
             ('अपनी top पाँच पुरानी videos का _thumbnail_ बदलो, और फ़र्क देखो।', 'अपनी टॉप पाँच पुरानी वीडियोज़ का थंबनेल बदलो, और फ़र्क देखो।'),
         ]},
    ]),
]
