"""(scene, Hinglish caption, spoken Hindi, pause after). Original script, not from the references."""
LINES = [
 ("road", "Pata hai sadak ke gaddhe", "पता है, सड़क के गड्ढे", 0.02),
 ("road", "kabhi bharte kyun nahi?", "कभी भरते क्यों नहीं?", 0.30),
 ("small", "Gaddha number ek,", "गड्ढा नंबर एक।", 0.12),
 ("small", "chhota wala, jisme sirf chappal jaati hai.", "छोटा वाला, जिसमें सिर्फ़ चप्पल जाती है।", 0.30),
 ("pool", "Gaddha number do,", "गड्ढा नंबर दो।", 0.12),
 ("pool", "itna bada, ki neta ji ne", "इतना बड़ा, कि नेता जी ने", 0.03),
 ("pool", "swimming pool bolkar udghatan kar diya!", "स्विमिंग पूल बोलकर, उद्घाटन कर दिया!", 0.40),
 ("neta", "Asli wajah? Neta ji sochte hain,", "असली वजह? नेता जी सोचते हैं,", 0.10),
 ("neta", "gaddha bhar diya, toh agle chunav mein", "गड्ढा भर दिया, तो अगले चुनाव में", 0.03),
 ("neta", "vaada kya karenge?", "वादा क्या करेंगे?", 0.40),
 ("crash", "Aur jo full speed mein", "और जो फ़ुल स्पीड में", 0.02),
 ("crash", "isme gir jaye,", "इसमें गिर जाए,", 0.45),
 ("medal", "use gold medal milta hai,", "उसे गोल्ड मेडल मिलता है,", 0.08),
 ("medal", "tairaki pratiyogita ka!", "तैराकी प्रतियोगिता का!", 0.45),
 ("slip", "Phir ek din,", "फिर एक दिन,", 0.12),
 ("slip", "neta ji khud gir gaye!", "नेता जी खुद गिर गए!", 0.85),
 ("end", "Aur agle hi din,", "और अगले ही दिन,", 0.15),
 ("end", "poori sadak ban gayi!", "पूरी सड़क बन गई!", 0.0),
]
LEAD, TAIL = 0.10, 3.0
