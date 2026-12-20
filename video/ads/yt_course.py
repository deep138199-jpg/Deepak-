"""YouTube course for singers / music channels: 5 lesson reels in the red & white TipReel style.
Only the logo, no offer. Advice is general; policy facts kept to well-documented ones
(copyright claim vs strike, 3 strikes in 90 days)."""

NEXT = {'label': 'Next', 'graphic': {'kind': 'logo'},
        'lines': [('अगला lesson, *अगली reel* में। _Follow_ करो!', 'अगला लेसन, अगली रील में। फ़ॉलो करो!')]}
END = {'label': 'Done', 'graphic': {'kind': 'logo'},
       'lines': [('Course पूरा! *Save* करो, और _share_ करो।', 'कोर्स पूरा! सेव करो, और शेयर करो।')]}


def lesson(n, title, sections, last=False):
    return {'id': f'yt-course-{n}', 'style': 'dark', 'theme': 'light', 'plain': True, 'title': title,
            'sections': sections + [END if last else NEXT]}


YT_COURSE = [
    lesson(1, 'YouTube course 1: release plan', [
        {'label': 'Lesson 1', 'graphic': {'kind': 'hook', 'icon': '🗓️', 'big': 'गाना release\n*ऐसे करो*', 'sub': 'YouTube Course · Lesson 1/5', 'subLine': 0},
         'lines': [
             ('Singers के लिए YouTube course, *Lesson 1*:', 'सिंगर्स के लिए यूट्यूब कोर्स, लेसन वन:'),
             ('गाना release _ऐसे_ करो।', 'गाना रिलीज़ ऐसे करो।'),
         ]},
        {'label': 'Plan', 'graphic': {'kind': 'list', 'title': 'Release *plan*', 'items': [['🎬', 'पहले: Shorts में teaser'], ['🎉', 'Release day: Premiere'], ['🔁', 'बाद में: नई clips']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('Release से पहले, Shorts में *teaser* डालो,', 'रिलीज़ से पहले, शॉर्ट्स में टीज़र डालो,'),
             ('release वाले दिन _Premiere_ रखो, fans के साथ live देखो,', 'रिलीज़ वाले दिन प्रीमियर रखो, फ़ैन्स के साथ लाइव देखो,'),
             ('और release के बाद, गाने की *नई clips* डालते रहो।', 'और रिलीज़ के बाद, गाने की नई क्लिप्स डालते रहो।'),
         ]},
        {'label': 'Pro tip', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'PRO TIP', 'icon': '⏰', 'title': 'हर बार *एक ही दिन*, एक ही समय', 'sub': 'Fans को पता रहे, नया गाना कब आएगा', 'subLine': 1},
         'lines': [
             ('Pro tip: गाने हमेशा *एक ही दिन* और समय पे डालो,', 'प्रो टिप: गाने हमेशा, एक ही दिन और समय पे डालो,'),
             ('ताकि fans को _पता_ रहे।', 'ताकि फ़ैन्स को पता रहे।'),
         ]},
    ]),
    lesson(2, 'YouTube course 2: Shorts', [
        {'label': 'Lesson 2', 'graphic': {'kind': 'hook', 'icon': '📱', 'big': 'Shorts से\n*गाना* चलाओ', 'sub': 'YouTube Course · Lesson 2/5', 'subLine': 0},
         'lines': [('Lesson 2: *Shorts* से गाना कैसे चलाएँ?', 'लेसन टू: शॉर्ट्स से गाना कैसे चलाएँ?')]},
        {'label': 'Step 1', 'graphic': {'kind': 'tip', 'n': 1, 'icon': '🎵', 'title': 'गाने की *सबसे अच्छी line*', 'sub': 'Hook वाला हिस्सा, 15 से 30 सेकंड', 'subLine': 1},
         'lines': [
             ('पहला: गाने की *सबसे अच्छी line* चुनो,', 'पहला: गाने की सबसे अच्छी लाइन चुनो,'),
             ('15 से 30 सेकंड का _hook_ वाला हिस्सा।', 'पंद्रह से तीस सेकंड का, हुक वाला हिस्सा।'),
         ]},
        {'label': 'Step 2', 'graphic': {'kind': 'tip', 'n': 2, 'icon': '🎭', 'title': 'एक गाना, *कई Shorts*', 'sub': 'Studio, behind the scenes, lip-sync', 'subLine': 1},
         'lines': [
             ('दूसरा: एक गाने से, *कई Shorts* बनाओ,', 'दूसरा: एक गाने से, कई शॉर्ट्स बनाओ,'),
             ('studio, behind the scenes, और _lip-sync_।', 'स्टूडियो, बिहाइंड द सीन्स, और लिप सिंक।'),
         ]},
        {'label': 'Step 3', 'graphic': {'kind': 'tip', 'n': 3, 'icon': '🔗', 'title': 'Short से *पूरे गाने* तक', 'sub': 'हर Short में full video का link जोड़ो', 'subLine': 1},
         'lines': [
             ('तीसरा: हर Short में, *पूरे गाने* का link जोड़ो,', 'तीसरा: हर शॉर्ट में, पूरे गाने का लिंक जोड़ो,'),
             ('ताकि लोग सीधा _full video_ पे पहुँचें।', 'ताकि लोग सीधा फ़ुल वीडियो पे पहुँचें।'),
         ]},
    ]),
    lesson(3, 'YouTube course 3: title & thumbnail', [
        {'label': 'Lesson 3', 'graphic': {'kind': 'hook', 'icon': '🖼️', 'big': 'Title और\n*thumbnail*', 'sub': 'YouTube Course · Lesson 3/5', 'subLine': 0},
         'lines': [('Lesson 3: गाने का *title* और thumbnail।', 'लेसन थ्री: गाने का टाइटल और थंबनेल।')]},
        {'label': 'Title', 'graphic': {'kind': 'list', 'title': 'Title का *formula*', 'items': [['🎤', 'Artist का नाम'], ['🎵', 'गाने का नाम'], ['✅', '(Official Video)']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('Title का formula: *artist का नाम*,', 'टाइटल का फ़ॉर्मूला: आर्टिस्ट का नाम,'),
             ('गाने का _नाम_,', 'गाने का नाम,'),
             ('और *Official Video*।', 'और ऑफ़िशियल वीडियो।'),
         ]},
        {'label': 'Example', 'graphic': {'kind': 'prompt', 'label': 'Example title', 'text': 'Guri - Pind Da Gaayak (Official Video)', 'typeLine': 0, 'typeEnd': 0},
         'lines': [('जैसे: *Guri*, Pind Da Gaayak, Official Video।', 'जैसे: गुरी, पिंड दा गायक, ऑफ़िशियल वीडियो।')]},
        {'label': 'Thumbnail', 'graphic': {'kind': 'tip', 'n': 2, 'tag': 'THUMBNAIL', 'big': '★', 'icon': '😍', 'title': 'चेहरा + *एक feeling*', 'sub': 'सारे गानों के thumbnail, एक ही style में', 'subLine': 1},
         'lines': [
             ('Thumbnail में, चेहरा और *एक feeling* दिखाओ,', 'थंबनेल में, चेहरा और एक फ़ीलिंग दिखाओ,'),
             ('और सारे गानों का _style_ एक जैसा रखो, ताकि लोग पहचान लें।', 'और सारे गानों का स्टाइल एक जैसा रखो, ताकि लोग पहचान लें।'),
         ]},
    ]),
    lesson(4, 'YouTube course 4: collab & community', [
        {'label': 'Lesson 4', 'graphic': {'kind': 'hook', 'icon': '🤝', 'big': 'Fans बनाओ,\n*सिर्फ़ views नहीं*', 'sub': 'YouTube Course · Lesson 4/5', 'subLine': 0},
         'lines': [
             ('Lesson 4: *Collab* और community।', 'लेसन फ़ोर: कोलैब और कम्युनिटी।'),
             ('Views नहीं, _fans_ बनाओ।', 'व्यूज़ नहीं, फ़ैन्स बनाओ।'),
         ]},
        {'label': 'Collab', 'graphic': {'kind': 'tip', 'n': 1, 'icon': '🎙️', 'title': 'दूसरे artists के साथ *collab*', 'sub': 'उनके fans, आपके fans', 'subLine': 1},
         'lines': [
             ('पहला: दूसरे singers, rappers या producers के साथ *collab* करो,', 'पहला: दूसरे सिंगर्स, रैपर्स या प्रोड्यूसर्स के साथ, कोलैब करो,'),
             ('उनके _fans_, आपके भी fans बनेंगे।', 'उनके फ़ैन्स, आपके भी फ़ैन्स बनेंगे।'),
         ]},
        {'label': 'Comments', 'graphic': {'kind': 'tip', 'n': 2, 'icon': '💬', 'title': 'हर *comment* का जवाब', 'sub': 'खासकर release के पहले घंटे में', 'subLine': 0},
         'lines': [('दूसरा: comments का *जवाब* दो, खासकर पहले घंटे में।', 'दूसरा: कमेंट्स का जवाब दो, ख़ासकर पहले घंटे में।')]},
        {'label': 'Community', 'graphic': {'kind': 'tip', 'n': 3, 'icon': '📣', 'title': '*Community* posts', 'sub': 'Poll: “अगला गाना कौन सा?”', 'subLine': 1},
         'lines': [
             ('तीसरा: *Community posts* में poll डालो,', 'तीसरा: कम्युनिटी पोस्ट्स में पोल डालो,'),
             ('जैसे, _अगला गाना_ कौन सा चाहिए?', 'जैसे, अगला गाना कौन सा चाहिए?'),
         ]},
    ]),
    lesson(5, 'YouTube course 5: copyright', [
        {'label': 'Lesson 5', 'graphic': {'kind': 'hook', 'icon': '©️', 'big': 'Copyright से\n*channel बचाओ*', 'sub': 'YouTube Course · Lesson 5/5', 'subLine': 0},
         'lines': [('Lesson 5: *Copyright* से channel बचाओ।', 'लेसन फ़ाइव: कॉपीराइट से चैनल बचाओ।')]},
        {'label': 'Claim vs Strike', 'graphic': {'kind': 'list', 'title': 'Claim vs *Strike*', 'items': [['🟡', 'Claim: कमाई दूसरे को जा सकती है'], ['🔴', 'Strike: channel पे खतरा'], ['⛔', '90 दिन में 3 strikes: channel हट सकता है']], 'itemLines': [0, 1, 2]},
         'lines': [
             ('Copyright *claim* में, कमाई दूसरे को जा सकती है।', 'कॉपीराइट क्लेम में, कमाई दूसरे को जा सकती है।'),
             ('पर _strike_, channel के लिए खतरा है।', 'पर स्ट्राइक, चैनल के लिए ख़तरा है।'),
             ('90 दिन में *3 strikes*, तो channel हट सकता है।', 'नब्बे दिन में तीन स्ट्राइक्स, तो चैनल हट सकता है।'),
         ]},
        {'label': 'License', 'graphic': {'kind': 'warn', 'title': 'Beat *license* के बिना नहीं', 'text': 'Free download beat? पहले उसका license पढ़ो', 'textLine': 0, 'line': 0},
         'lines': [('इसलिए, बिना *license* के किसी का beat या गाना मत डालो।', 'इसलिए, बिना लाइसेंस के, किसी का बीट या गाना मत डालो।')]},
        {'label': 'Bonus', 'graphic': {'kind': 'tip', 'n': 9, 'big': '★', 'tag': 'BONUS', 'icon': '🛡️', 'title': 'अपने गाने को *Content ID* से बचाओ', 'sub': 'कई music distributors ये सुविधा देते हैं', 'subLine': 1},
         'lines': [
             ('Bonus: अपने गाने को, *Content ID* से बचाओ,', 'बोनस: अपने गाने को, कॉन्टेंट आईडी से बचाओ,'),
             ('कई music _distributors_ ये सुविधा देते हैं।', 'कई म्यूज़िक डिस्ट्रीब्यूटर्स, ये सुविधा देते हैं।'),
         ]},
    ], last=True),
]
