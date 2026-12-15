export type LangCode = "en" | "hi" | "mr" | "gu" | "bn" | "ta" | "te" | "kn" | "pa" | "or";

export interface LangMeta {
    code: LangCode;
    label: string;
    short: string;
    lang: string;
}

export const LANGUAGES: LangMeta[] = [
    { code: "en", label: "English", short: "EN", lang: "en" },
    { code: "hi", label: "हिंदी", short: "HI", lang: "hi" },
    { code: "mr", label: "मराठी", short: "MR", lang: "mr" },
    { code: "gu", label: "ગુજરાતી", short: "GU", lang: "gu" },
    // { code: "bn", label: "বাংলা", short: "BN", lang: "bn" },
    // { code: "ta", label: "தமிழ்", short: "TA", lang: "ta" },
    // { code: "te", label: "తెలుగు", short: "TE", lang: "te" },
    // { code: "kn", label: "ಕನ್ನಡ", short: "KN", lang: "kn" },
    // { code: "pa", label: "ਪੰਜਾਬੀ", short: "PA", lang: "pa" },
    // { code: "or", label: "ଓଡ଼ିଆ", short: "OR", lang: "or" },
];

export const UI_TRANSLATIONS: Record<string, Record<string, string>> = {
    "en": {
        "nav.home": "Home",
        "nav.about": "About Guru Ji",
        "nav.services": "All Puja",
        "nav.contact": "Contact",
        "nav.book": "📞 Book a Puja",

        "hero.tagline": "ॐ नमः शिवाय 🪔",
        "hero.h1.pre": "Best ",
        "hero.h1.highlight": "Pandit in Trimbakeshwar",
        "hero.h1.post": ", Nashik",
        "hero.desc": "Experience authentic Vedic rituals with our trusted Trimbakeshwar Pandit Ji — 25+ years of expertise in Kalsarp Puja, Rudrabhishek, Narayan Nagbali & more. Book your sacred ceremony today.",
        "hero.book": "📿 Book Puja Now",
        "hero.call": "📞 Call Now",
        "hero.b1": "25+ Years Experience",
        "hero.b2": "1000+ Pujas Completed",
        "hero.b3": "Trusted by 500+ Families",

        "intro.tag": "🙏 Who We Are",
        "intro.title": "Trusted Hindu Pandit at Trimbakeshwar Jyotirlinga",
        "intro.p1": "Our Guru Ji is a highly respected Pandit in Trimbakeshwar, Nashik with over 25 years of experience in authentic Vedic rituals. Holding a Shashtri degree in Sanskrit and Vedic Sciences, he has guided thousands of families through sacred life ceremonies at the holy Trimbakeshwar Jyotirlinga — one of the 12 sacred Jyotirlingas of India.",
        "intro.p2": "Whether you seek relief from Kalsarp Dosh, blessings of Lord Shiva through Rudrabhishek, or ancestral peace via Narayan Nagbali, Guru Ji performs every ritual with devotion, proper Sanskrit mantras, and strict Vedic tradition.",
        "intro.btn1": "Learn About Guru Ji →",
        "intro.btn2": "View All Puja Services",

        "feat.tag": "🕉️ Sacred Ceremonies",
        "feat.title": "Popular Puja Services",
        "feat.desc": "Authentic Trimbakeshwar puja booking — performed by expert Pandit Ji.",
        "feat.b1.name": "Kalsarp Puja",
        "feat.b1.desc": "Remove Kalsarp Dosh from your Kundali. Performed exclusively at Trimbakeshwar Jyotirlinga with Vedic mantras.",
        "feat.b2.name": "Rudrabhishek",
        "feat.b2.desc": "Sacred Abhishek of Lord Shiva with Panchamrit and bilva leaves. Removes negativity, grants prosperity.",
        "feat.b3.name": "Narayan Nagbali",
        "feat.b3.desc": "Rare 3-day ritual for relief from ancestral curses and Pitru Dosha — exclusively performed in Trimbakeshwar.",
        "feat.btnBook": "💬 Book Now",
        "feat.btnView": "View All Puja Services →",

        "why.tag": "🌟 Our Promise",
        "why.title": "Why Choose Our Pandit Ji?",
        "why.desc": "Thousands of devotees trust us for authentic, peaceful, and spiritually enriching puja experiences in Trimbakeshwar.",

        "why.1.title": "Vedic Certified",
        "why.1.desc": "Shashtri degree in Sanskrit & Vedic Sciences. All rituals performed with proper Shastrokta vidhi.",
        "why.2.title": "At Sacred Jyotirlinga",
        "why.2.desc": "Located at Trimbakeshwar — one of India's 12 Jyotirlingas. Every puja blessed with divine energy.",
        "why.3.title": "Muhurat Expertise",
        "why.3.desc": "Puja scheduled at the most auspicious Muhurat (time) for maximum spiritual and worldly benefit.",
        "why.4.title": "Home Visits Available",
        "why.4.desc": "Can conduct Griha Pravesh, Satyanarayan Puja, and other ceremonies at your residence in Nashik.",
        "why.5.title": "Hindi & Marathi Support",
        "why.5.desc": "Full guidance and explanation in Hindi and Marathi so you understand every step of your puja.",
        "why.6.title": "Transparent Pricing",
        "why.6.desc": "No hidden costs. Clear, upfront pricing for every puja service. Call or WhatsApp for a free quote.",

        "cta.tag": "ॐ नमः शिवाय",
        "cta.title": "Ready to Book Your Puja?",
        "cta.desc": "Connect with our Trimbakeshwar Pandit Ji today. Available daily 6 AM – 8 PM. WhatsApp for instant booking or call for a free consultation.",
        "cta.btnW": "Book Puja on WhatsApp",
        "cta.btnC": "📞 Call Now",
        "cta.sub": "🕐 Available Daily: 6:00 AM – 8:00 PM  |  📍 Trimbakeshwar, Nashik, Maharashtra",

        "footer.desc": "Trusted Trimbakeshwar Pandit Ji offering authentic Hindu puja services in Nashik. Expert in Kalsarp Puja and Rudrabhishek.",
        "footer.quick": "Quick Links",
        "footer.services": "Our Services",
        "footer.contact": "Contact Us",
        "footer.rights": "© 2024 Pandit Ji Trimbakeshwar. All rights reserved.",
        "footer.s1": "Kalsarp Dosh Puja",
        "footer.s2": "Rudrabhishek",
        "footer.s3": "Narayan Nagbali",
        "footer.s4": "Mahamrityunjay Jaap"
    },
    "hi": {
        "nav.home": "होम",
        "nav.about": "गुरु जी के बारे में",
        "nav.services": "सभी पूजा",
        "nav.contact": "संपर्क करें",
        "nav.book": "📞 पूजा बुक करें",

        "hero.tagline": "ॐ नमः शिवाय 🪔",
        "hero.h1.pre": "सर्वश्रेष्ठ ",
        "hero.h1.highlight": "त्र्यंबकेश्वर में पंडित जी",
        "hero.h1.post": ", नासिक",
        "hero.desc": "हमारे विश्वसनीय त्र्यंबकेश्वर पंडित जी के साथ प्रामाणिक वैदिक अनुष्ठानों का अनुभव करें — Kaal Sarp Dosh Puja, रुद्राभिषेक, नारायण नागबली आदि में 25+ वर्षों की विशेषज्ञता। आज ही अपना पवित्र अनुष्ठान बुक करें।",
        "hero.book": "📿 अभी पूजा बुक करें",
        "hero.call": "📞 कॉल करें",
        "hero.b1": "25+ वर्षों का अनुभव",
        "hero.b2": "1000+ अनुष्ठान संपन्न",
        "hero.b3": "500+ परिवारों का विश्वास",

        "intro.tag": "🙏 हम कौन हैं",
        "intro.title": "त्र्यंबकेश्वर ज्योतिर्लिंग में विश्वसनीय हिंदू पंडित जी",
        "intro.p1": "हमारे गुरु जी नासिक और त्र्यंबकेश्वर में एक अत्यंत सम्मानित Pandit in Trimbakeshwar हैं, जिन्हें प्रामाणिक वैदिक अनुष्ठानों में 25 से अधिक वर्षों का अनुभव है। संस्कृत और वैदिक विज्ञान में शास्त्री डिग्री प्राप्त, उन्होंने भारत के 12 पवित्र ज्योतिर्लिंगों में से एक, त्र्यंबकेश्वर ज्योतिर्लिंग में हजारों परिवारों का मार्गदर्शन किया है।",
        "intro.p2": "चाहे आप Kaal Sarp Dosh से मुक्ति चाहते हों, रुद्राभिषेक के माध्यम से भगवान शिव का आशीर्वाद, या नारायण नागबली के माध्यम से पैतृक शांति, गुरु जी प्रत्येक अनुष्ठान को भक्ति, उचित संस्कृत मंत्रों और सख्त वैदिक परंपरा के साथ करते हैं।",
        "intro.btn1": "गुरु जी के बारे में जानें →",
        "intro.btn2": "सभी पूजा सेवाएँ देखें",

        "feat.tag": "🕉️ पवित्र अनुष्ठान",
        "feat.title": "लोकप्रिय पूजा सेवाएँ",
        "feat.desc": "प्रामाणिक Trimbakeshwar Puja Booking — विशेषज्ञ पंडित जी द्वारा संपन्न।",
        "feat.b1.name": "Kaal Sarp Dosh Puja",
        "feat.b1.desc": "अपनी कुंडली से काल सर्प दोष दूर करें। केवल त्र्यंबकेश्वर ज्योतिर्लिंग में वैदिक मंत्रों के साथ किया जाता है।",
        "feat.b2.name": "Rudrabhishek",
        "feat.b2.desc": "पंचामृत और बिल्व पत्र के साथ भगवान शिव का पवित्र अभिषेक। नकारात्मकता दूर करता है, समृद्धि प्रदान करता है।",
        "feat.b3.name": "Narayan Nagbali",
        "feat.b3.desc": "पैतृक श्राप और पितृ दोष से राहत के लिए दुर्लभ 3 दिवसीय अनुष्ठान — विशेष रूप से त्र्यंबकेश्वर में किया जाता है।",
        "feat.btnBook": "💬 अभी बुक करें",
        "feat.btnView": "सभी पूजा सेवाएँ देखें →",

        "why.tag": "🌟 हमारा वचन",
        "why.title": "हमारे पंडित जी को ही क्यों चुनें?",
        "why.desc": "त्र्यंबकेश्वर में प्रामाणिक, शांतिपूर्ण और आध्यात्मिक रूप से समृद्ध पूजा अनुभवों के लिए हजारों भक्त हम पर भरोसा करते हैं।",

        "why.1.title": "वैदिक प्रमाणित",
        "why.1.desc": "संस्कृत और वैदिक विज्ञान में शास्त्री डिग्री। सभी अनुष्ठान उचित शास्त्रोक्त विधि से किए जाते हैं।",
        "why.2.title": "पवित्र ज्योतिर्लिंग में",
        "why.2.desc": "त्र्यंबकेश्वर में स्थित - भारत के 12 ज्योतिर्लिंगों में से एक। हर पूजा को दैवीय ऊर्जा का आशीर्वाद प्राप्त है।",
        "why.3.title": "मुहूर्त विशेषज्ञता",
        "why.3.desc": "अधिकतम आध्यात्मिक और सांसारिक लाभ के लिए सबसे शुभ मुहूर्त (समय) पर पूजा निर्धारित की जाती है।",
        "why.4.title": "घर पर भी पूजा",
        "why.4.desc": "Nashik में आपके आवास पर गृह प्रवेश, सत्यनारायण पूजा और अन्य समारोह आयोजित कर सकते हैं।",
        "why.5.title": "हिंदी और मराठी समर्थन",
        "why.5.desc": "हिंदी और मराठी में पूर्ण मार्गदर्शन और स्पष्टीकरण ताकि आप अपनी पूजा के हर चरण को समझ सकें।",
        "why.6.title": "पारदर्शी मूल्य निर्धारण",
        "why.6.desc": "कोई छिपा हुआ शुल्क नहीं। प्रत्येक पूजा सेवा के लिए स्पष्ट, अग्रिम मूल्य। निःशुल्क जानकारी के लिए कॉल या WhatsApp करें।",

        "cta.tag": "ॐ नमः शिवाय",
        "cta.title": "क्या आप अपनी पूजा बुक करने के लिए तैयार हैं?",
        "cta.desc": "आज ही हमारे Trimbakeshwar Pandit Ji से जुड़ें। प्रतिदिन सुबह 6 बजे से रात 8 बजे तक उपलब्ध। तत्काल बुकिंग के लिए व्हाट्सएप करें या निःशुल्क परामर्श के लिए कॉल करें।",
        "cta.btnW": "WhatsApp पर पूजा बुक करें",
        "cta.btnC": "📞 अभी कॉल करें",
        "cta.sub": "🕐 प्रतिदिन उपलब्ध: सुबह 6:00 बजे - रात 8:00 बजे | 📍 त्र्यंबकेश्वर, नासिक, महाराष्ट्र",

        "footer.desc": "विश्वसनीय त्र्यंबकेश्वर पंडित जी नासिक में प्रामाणिक हिंदू पूजा सेवाएं प्रदान करते हैं। Kaal Sarp Puja और Rudrabhishek में विशेषज्ञ।",
        "footer.quick": "महत्वपूर्ण लिंक",
        "footer.services": "हमारी सेवाएँ",
        "footer.contact": "संपर्क करें",
        "footer.rights": "© 2024 Pandit Ji Trimbakeshwar. सर्वाधिकार सुरक्षित।",
        "footer.s1": "Kaal Sarp Dosh Puja",
        "footer.s2": "Rudrabhishek",
        "footer.s3": "Narayan Nagbali",
        "footer.s4": "Mahamrityunjay Jaap"
    }
};

export const PUJA_TRANSLATIONS: Record<string, Partial<Record<LangCode, string>>> = {

    "kalsarp-dosh-puja-trimbakeshwar": {
        en: "Kalsarp Dosh is formed when all 7 planets are positioned between Rahu and Ketu in one's Kundali. This powerful Nivaran Puja, exclusively performed at Trimbakeshwar Jyotirlinga, removes lifelong obstacles and restores prosperity, peace, and success. Our Pandit Ji has performed 500+ Kalsarp Pujas with strict Vedic Shastrokta Vidhi.",
        hi: "काल सर्प दोष तब बनता है जब किसी की कुंडली में सभी 7 ग्रह राहु और केतु के बीच स्थित होते हैं। यह शक्तिशाली निवारण पूजा विशेष रूप से त्रयम्बकेश्वर ज्योतिर्लिंग में की जाती है जो जीवन भर की बाधाओं को दूर करती है और समृद्धि, शांति व सफलता को पुनः स्थापित करती है। हमारे पंडित जी ने शास्त्रोक्त विधि से 500 से अधिक काल सर्प पूजाएं संपन्न की हैं।",
        mr: "काल सर्प दोष तेव्हा तयार होतो जेव्हा एखाद्याच्या कुंडलीत सर्व 7 ग्रह राहू आणि केतूच्या मध्ये असतात. ही शक्तिशाली निवारण पूजा विशेषतः त्र्यंबकेश्वर ज्योतिर्लिंगावर केली जाते जी आयुष्यभरातील अडथळे दूर करते आणि समृद्धी, शांती व यश पुन्हा प्रदान करते. आमच्या पंडित जींनी शास्त्रोक्त विधीने 500 हून अधिक काल सर्प पूजा केल्या आहेत.",
        gu: "કાળ સર્પ દોષ ત્યારે રચાય છે જ્યારે કોઈની કુંડળીમાં બધા 7 ગ્રહો રાહુ અને કેતુ વચ્ચે સ્થિત હોય. આ શક્તિશાળી નિવારણ પૂજા ખાસ ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ ખાતે કરવામાં આવે છે, જે જીવનભરની બાધાઓ દૂર કરે છે અને સમૃદ્ધિ, શાંતિ અને સફળતા પ્રદાન કરે છે. અમારા પંડિત જીએ 500+ કાળ સર્પ પૂજા શાસ્ત્રોક્ત વિધિ સાથે સંપન્ન કરી છે.",
    },

    "mahamrityunjay-jaap-nashik": {
        en: "The Mahamrityunjay Mantra is a powerful Vedic chant dedicated to Lord Shiva for health, longevity, and protection from untimely death. We perform 1,08,000 or 1,25,000 chants with havan by experienced Pandit Ji in Nashik and Trimbakeshwar. Ideal for those suffering from chronic illness or wishing to pray for the health of elders.",
        hi: "महामृत्युंजय मंत्र एक शक्तिशाली वैदिक मंत्र है जो भगवान शिव को स्वास्थ्य, दीर्घायु और अकाल मृत्यु से सुरक्षा के लिए समर्पित है। हम नासिक और त्रयम्बकेश्वर में अनुभवी पंडित जी द्वारा हवन सहित 1,08,000 या 1,25,000 जप करते हैं। यह पूजा पुरानी बीमारी से पीड़ित या बड़ों के स्वास्थ्य के लिए प्रार्थना करने वाले भक्तों के लिए अत्यंत उपयुक्त है।",
        mr: "महामृत्युंजय मंत्र हा भगवान शिवाला समर्पित एक शक्तिशाली वैदिक जप आहे जो आरोग्य, दीर्घायुष्य आणि अकाल मृत्यूपासून संरक्षणासाठी केला जातो. आम्ही नाशिक आणि त्र्यंबकेश्वर येथे अनुभवी पंडित जींद्वारे हवनासह 1,08,000 किंवा 1,25,000 जप करतो. जुनाट आजाराने ग्रस्त किंवा वडीलधाऱ्यांच्या आरोग्यासाठी प्रार्थना करू इच्छिणाऱ्यांसाठी हे आदर्श आहे.",
        gu: "મહામૃત્યુંજય મંત્ર ભગવાન શિવને સ્વાસ્થ્ય, દીર્ઘાયુ અને અકાળ મૃત્યુથી રક્ષણ માટે સમર્પિત શક્તિશાળી વૈદિક જાપ છે. અમે નાશિક અને ત્ર્યંબકેશ્વરમાં અનુભવી પંડિત જી દ્વારા હવન સાથે 1,08,000 કે 1,25,000 જાપ કરીએ છીએ. ક્રોનિક બીમારીથી પીડિત કે વડીલોના સ્વાસ્થ્ય માટે પ્રાર્થના ઇચ્છતા ભક્તો માટે આ પૂજા ઉત્તમ છે.",
    },

    "rudrabhishek-trimbakeshwar": {
        en: "Rudrabhishek is the sacred Abhishek of Shivalinga at Trimbakeshwar Jyotirlinga with Panchamrit, bilva leaves, and Vedic Rudra mantras. Performed by our expert Pandit Ji, it removes negativity and invites Lord Shiva's divine blessings for success, peace, and spiritual growth. Highly recommended on Mondays, Shravan month, and Mahashivratri.",
        hi: "रुद्राभिषेक त्रयम्बकेश्वर ज्योतिर्लिंग में पंचामृत, बिल्व पत्र और वैदिक रुद्र मंत्रों के साथ शिवलिंग का पवित्र अभिषेक है। हमारे विशेषज्ञ पंडित जी द्वारा किया गया यह पूजन नकारात्मकता को दूर करता है और सफलता, शांति व आध्यात्मिक विकास के लिए भगवान शिव की दिव्य कृपा को आमंत्रित करता है। सोमवार, श्रावण मास और महाशिवरात्रि पर विशेष रूप से अनुशंसित।",
        mr: "रुद्राभिषेक हा त्र्यंबकेश्वर ज्योतिर्लिंगावर पंचामृत, बेलपत्र आणि वैदिक रुद्र मंत्रांसह शिवलिंगाचा पवित्र अभिषेक आहे. आमच्या तज्ज्ञ पंडित जींद्वारे केली जाणारी ही पूजा नकारात्मकता दूर करते आणि यश, शांती व आध्यात्मिक विकासासाठी भगवान शिवाची दिव्य कृपा आमंत्रित करते. सोमवार, श्रावण महिना आणि महाशिवरात्रीला विशेष शिफारस केलेली.",
        gu: "રુદ્રાભિષેક ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ ખાતે પંચામૃત, બિલ્વ પત્ર અને વૈદિક રુદ્ર મંત્રો સાથે શિવલિંગનો પવિત્ર અભિષેક છે. અમારા નિષ્ણાત પંડિત જી દ્વારા સંપન્ન આ પૂજન નકારાત્મકતા દૂર કરે છે અને સફળતા, શાંતિ અને આધ્યાત્મિક વિકાસ માટે ભગવાન શિવની દૈવી કૃપા આમંત્રે છે. સોમવાર, શ્રાવણ મહિનો અને મહાશિવરાત્રીએ વિશેષ ભલામણ.",
    },

    "narayan-nagbali-trimbakeshwar": {
        en: "Narayan Nagbali is a rare and powerful 3-day Vedic ritual that can only be performed at Trimbakeshwar. It provides relief from ancestral curses (Pitru Shraap), accidental death karma, and Nagbali Dosha. This ritual is highly potent and must be performed only by an authorized and experienced Pandit Ji.",
        hi: "नारायण नागबली एक दुर्लभ और शक्तिशाली 3-दिवसीय वैदिक अनुष्ठान है जो केवल त्रयम्बकेश्वर में किया जा सकता है। यह पितृ श्राप, दुर्घटना मृत्यु कर्म और नागबली दोष से मुक्ति प्रदान करता है। यह अनुष्ठान अत्यंत प्रभावशाली है और केवल अधिकृत एवं अनुभवी पंडित जी द्वारा ही किया जाना चाहिए।",
        mr: "नारायण नागबली हे एक दुर्मिळ आणि शक्तिशाली 3-दिवसीय वैदिक अनुष्ठान आहे जे केवळ त्र्यंबकेश्वर येथेच केले जाऊ शकते. हे पितृ शाप, अपघाती मृत्यू कर्म आणि नागबली दोषापासून मुक्तता देते. हे अनुष्ठान अत्यंत प्रभावशाली असून केवळ अधिकृत आणि अनुभवी पंडित जींद्वारेच केले जावे.",
        gu: "નારાયણ નાગબળી એ એક દુર્લભ અને શક્તિશાળી 3-દિવસીય વૈદિક અનુષ્ઠાન છે જે ફક્ત ત્ર્યંબકેશ્વર ખાતે જ કરી શકાય. તે પિતૃ શ્રાપ, અકસ્માત મૃત્યુ કર્મ અને નાગળ દોષથી રાહત આપે છે. આ અનુષ્ઠાન અત્યંત પ્રભાવશાળી છે અને ફક્ત અધિકૃત અને અનુભવી પંડિત જી દ્વારા જ સંપન્ન થવું જોઈએ.",
    },

    "pitru-dosh-puja-trimbakeshwar": {
        en: "Pitru Dosh occurs due to unsatisfied ancestors and leads to family problems, financial issues, and childlessness. Our Pitru Dosh Nivaran Puja and Shradh ceremony at Trimbakeshwar seeks blessings from departed ancestors and removes this powerful dosha. Performed on auspicious Pitru Paksha days and as prescribed by your Kundali.",
        hi: "पितृ दोष असंतुष्ट पूर्वजों के कारण होता है और पारिवारिक समस्याओं, आर्थिक कठिनाइयों और संतानहीनता का कारण बनता है। त्रयम्बकेश्वर में हमारी पितृ दोष निवारण पूजा और श्राद्ध समारोह दिवंगत पूर्वजों का आशीर्वाद प्राप्त करता है और इस शक्तिशाली दोष को समाप्त करता है। यह पूजा शुभ पितृ पक्ष के दिनों में और आपकी कुंडली के अनुसार निर्धारित तिथियों पर की जाती है।",
        mr: "पितृ दोष असमाधानी पूर्वजांमुळे उद्भवतो आणि कौटुंबिक समस्या, आर्थिक अडचणी आणि संतानहीनता यांना कारणीभूत ठरतो. त्र्यंबकेश्वर येथे आमची पितृ दोष निवारण पूजा आणि श्राद्ध समारंभ दिवंगत पूर्वजांचे आशीर्वाद मिळवतो आणि हा शक्तिशाली दोष दूर करतो. शुभ पितृ पक्षाच्या दिवशी आणि कुंडलीनुसार निर्धारित तिथींवर ही पूजा केली जाते.",
        gu: "પિત્રુ દોષ અસંતૃષ્ટ પૂર્વજોના કારણે ઉત્પન્ન થાય છે અને કૌટુંબિક સમસ્યાઓ, આર્થિક મુશ્કેલીઓ અને સંતાનહીનતાનું કારણ બને છે. ત્ર્યંબકેશ્વર ખાતે અમારી પિત્રુ દોષ નિવારણ પૂજા અને શ્રાદ્ધ સમારોહ દિવંગત પૂર્વજોનો આશીર્વાદ મેળવે છે અને આ શક્તિશાળી દોષ દૂર કરે છે. શુભ પિત્રુ પક્ષના દિવસે અને આપની કુંડળી પ્રમાણે નિર્ધારિત તિથીઓ પર પૂજા સંપન્ન થાય છે.",
    },

    "tantra-vidya-siddhi-puja": {
        en: "Tantra Vidya encompasses sacred Vedic knowledge for protection, healing, and well-being. Our Pandit Ji performs authenticated Tantra Vidya rituals including Kavach Puja, Yantra Siddhi, and Graha Shanti with complete reverence and purity. Every ritual is conducted strictly as per Vedic Agama Shastra with full transparency.",
        hi: "तंत्र विद्या में सुरक्षा, उपचार और कल्याण के लिए पवित्र वैदिक ज्ञान शामिल है। हमारे पंडित जी पूर्ण श्रद्धा और पवित्रता के साथ कवच पूजा, यंत्र सिद्धि और ग्रह शांति सहित प्रामाणिक तंत्र विद्या अनुष्ठान करते हैं। प्रत्येक अनुष्ठान वैदिक आगम शास्त्र के अनुसार पूर्ण पारदर्शिता के साथ संपन्न किया जाता है।",
        mr: "तंत्र विद्येत संरक्षण, उपचार आणि कल्याणासाठी पवित्र वैदिक ज्ञान समाविष्ट आहे. आमचे पंडित जी पूर्ण श्रद्धा आणि पावित्र्याने कवच पूजा, यंत्र सिद्धी आणि ग्रह शांती असे प्रमाणित तंत्र विद्या अनुष्ठान करतात. प्रत्येक अनुष्ठान वैदिक आगम शास्त्रानुसार पूर्ण पारदर्शकतेने पार पाडले जाते.",
        gu: "તંત્ર વિદ્યામાં રક્ષણ, ઉપચાર અને કલ્યાણ માટે પવિત્ર વૈદિક જ્ઞાન સમાવિષ્ટ છે. અમારા પંડિત જી સંપૂર્ણ શ્રદ્ધા અને પવિત્રતા સાથે કવચ પૂજા, યંત્ર સિદ્ધિ અને ગ્રહ શાંતિ સહિત પ્રમાણિત તંત્ર વિદ્યા અનુષ્ઠાન કરે છે. દરેક અનુષ્ઠાન વૈદિક આગમ શાસ્ત્ર પ્રમાણે સંપૂર્ણ પારદર્શિતા સાથે સંપન્ન થાય છે.",
    },
};

/** Fallback translation (used if slug not found) */
export const DEFAULT_TRANSLATION: Partial<Record<LangCode, string>> = {
    en: "This sacred puja is conducted by experienced Pandit Ji at Trimbakeshwar Jyotirlinga with strict adherence to Vedic Shastrokta Vidhi. Contact for detailed consultation.",
    hi: "यह पवित्र पूजा त्रयम्बकेश्वर ज्योतिर्लिंग में अनुभवी पंडित जी द्वारा वैदिक शास्त्रोक्त विधि का पालन करते हुए संपन्न की जाती है। विस्तृत परामर्श के लिए संपर्क करें।",
    mr: "ही पवित्र पूजा त्र्यंबकेश्वर ज्योतिर्लिंगावर अनुभवी पंडित जींद्वारे वैदिक शास्त्रोक्त विधीचे पालन करून केली जाते. तपशीलवार सल्ल्यासाठी संपर्क साधा.",
    gu: "આ પવિત્ર પૂજા ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ ખાતે અનુભવી પંડિત જી દ્વારા વૈદિક શાસ્ત્રોક્ત વિધિ અનુસાર સંપન્ન કરવામાં આવે છે. વિગતવાર પરામર્શ માટે સંપર્ક કરો.",
};
