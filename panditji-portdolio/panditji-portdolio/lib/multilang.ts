export type HeroLangCode = "hi" | "en" | "mr" | "gu" | "te" | "kn" | "bn" | "pa";

export interface HeroLangMeta {
    code: HeroLangCode;
    label: string;
}

export const HERO_LANGUAGES: HeroLangMeta[] = [
    { code: "hi", label: "हिंदी" },
    { code: "en", label: "English" },
    { code: "mr", label: "मराठी" },
    { code: "gu", label: "ગુજરાતી" },
    { code: "te", label: "తెలుగు" },
    { code: "kn", label: "ಕನ್ನಡ" },
    { code: "bn", label: "বাংলা" },
    { code: "pa", label: "ਪੰਜਾਬੀ" },
];

export const HERO_TRANSLATIONS: Record<HeroLangCode, {
    chant: string;
    mrityunjayPrefix: string;
    highlight: string;
    locationSuffix: string;
    descPart1: string;
    descHighlight1: string;
    descPart2: string;
    descHighlight2: string;
    descPart3: string;
    badges: { icon: string; label: string }[];
    bookBtn: string;
    callBtn: string;
    scrollText: string;
}> = {
    hi: {
        chant: "🔱 ॐ नमः शिवाय",
        mrityunjayPrefix: "श्री ",
        highlight: "आयुषाचार्य गुरुजी",
        locationSuffix: "(त्र्यंबकेश्वर, नाशिक)",
        descPart1: "त्र्यंबकेश्वर नाशिक",
        descHighlight1: " में वैदिक विधि से कालसर्प दोष पूजा, रुद्राभिषेक, नारायण नागबली एवं अन्य धार्मिक अनुष्ठान अनुभवी ",
        descPart2: "पंडित जी",
        descHighlight2: " द्वारा संपन्न कराए जाते हैं।",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ वर्षों का अनुभव" },
            { icon: "📿", label: "कालसर्प दोष विशेषज्ञ" },
            { icon: "🙏", label: "5000+ पूजा सम्पन्न" },
            { icon: "⭐", label: "3500+ परिवारों का विश्वास" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    en: {
        chant: "🔱 Om Namah Shivaya",
        mrityunjayPrefix: "Shri ",
        highlight: "Ayushacharya Guruji",
        locationSuffix: "(Trimbakeshwar, Nashik)",
        descPart1: "Trimbakeshwar Nashik",
        descHighlight1: " — Authentic Kalsarp Dosh Puja, Rudrabhishek, Narayan Nagbali & other Vedic rituals performed by experienced ",
        descPart2: "Pandit Ji",
        descHighlight2: ".",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ Years Experience" },
            { icon: "📿", label: "Kalsarp Dosh Expert" },
            { icon: "🙏", label: "5000+ Pujas Done" },
            { icon: "⭐", label: "3500+ Families Trust" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    mr: {
        chant: "🔱 ॐ नमः शिवाय",
        mrityunjayPrefix: "श्री ",
        highlight: "आयुषाचार्य गुरुजी",
        locationSuffix: "(त्र्यंबकेश्वर, नाशिक)",
        descPart1: "त्र्यंबकेश्वर नाशिक",
        descHighlight1: " मध्ये वैदिक पद्धतीने कालसर्प दोष पूजा, रुद्राभिषेक, नारायण नागबळी आणि इतर धार्मिक अनुष्ठान अनुभवी ",
        descPart2: "पंडित जी",
        descHighlight2: " द्वारे संपन्न केले जातात.",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ वर्षांचा अनुभव" },
            { icon: "📿", label: "कालसर्प दोष तज्ञ" },
            { icon: "🙏", label: "5000+ पूजा संपन्न" },
            { icon: "⭐", label: "3500+ कुटुंबांचा विश्वास" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    gu: {
        chant: "🔱 ૐ નમઃ શિવાય",
        mrityunjayPrefix: "શ્રી ",
        highlight: "આયુષાચાર્ય ગુરુજી",
        locationSuffix: "(ત્ર્યંબકેશ્વર, નાસિક)",
        descPart1: "ત્ર્યંબકેશ્વર નાસિક",
        descHighlight1: " માં વૈદિક વિધિથી કાલસર્પ દોષ પૂજા, રુદ્રાભિષેક, નારાયણ નાગબલી અને અન્ય ધાર્મિક અનુષ્ઠાન અનુભવી ",
        descPart2: "પંડિત જી",
        descHighlight2: " દ્વારા સંપન્ન કરવામાં આવે છે.",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ વર્ષનો અનુભવ" },
            { icon: "📿", label: "કાલસર્પ દોષ નિષ્ણાત" },
            { icon: "🙏", label: "5000+ પૂજા સંપન્ન" },
            { icon: "⭐", label: "3500+ પરિવારોનો વિશ્વાસ" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    te: {
        chant: "🔱 ఓం నమః శివాయ",
        mrityunjayPrefix: "శ్రీ ",
        highlight: "ఆయుషాచార్య గురూజీ",
        locationSuffix: "(త్రయంబకేశ్వర్, నాసిక్)",
        descPart1: "త్రయంబకేశ్వర్ నాసిక్",
        descHighlight1: " లో వేద పద్ధతిలో కాలసర్ప దోష పూజ, రుద్రాభిషేకం, నారాయణ నాగబలి మరియు ఇతర మతపరమైన ఆచారాలు అనుభవం ఉన్న ",
        descPart2: "పండిట్ జీ",
        descHighlight2: " ద్వారా నిర్వహించబడతాయి.",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ సంవత్సరాల అనుభవం" },
            { icon: "📿", label: "కాలసర్ప దోష నిపుణుడు" },
            { icon: "🙏", label: "5000+ పూజలు పూర్తయ్యాయి" },
            { icon: "⭐", label: "3500+ కుటుంబాల నమ్మకం" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    kn: {
        chant: "🔱 ಓಂ ನಮಃ ಶಿವಾಯ",
        mrityunjayPrefix: "ಶ್ರೀ ",
        highlight: "ಆಯುಷಾಚಾರ್ಯ ಗುರೂಜಿ",
        locationSuffix: "(ತ್ರಯಂಬಕೇಶ್ವರ, ನಾಸಿಕ್)",
        descPart1: "ತ್ರಯಂಬಕೇಶ್ವರ ನಾಸಿಕ್",
        descHighlight1: " ದಲ್ಲಿ ವೈದಿಕ ವಿಧಾನದೊಂದಿಗೆ ಕಾಳಸರ್ಪ ದೋಷ ಪೂಜೆ, ರುದ್ರಾಭಿಷೇಕ, ನಾರಾಯಣ ನಾಗಬಲಿ ಮತ್ತು ಇತರ ಧಾರ್ಮಿಕ ವಿಧಿಗಳನ್ನು ಅನುಭವಿ ",
        descPart2: "ಪಂಡಿತ್ ಜಿ",
        descHighlight2: " ಅವರು ನಿರ್ವಹಿಸುತ್ತಾರೆ.",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ ವರ್ಷಗಳ ಅನುಭವ" },
            { icon: "📿", label: "ಕಾಳಸರ್ಪ ದೋಷ ತಜ್ಞರು" },
            { icon: "🙏", label: "5000+ ಪೂಜೆಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ" },
            { icon: "⭐", label: "3500+ ಕುಟುಂಬಗಳ ವಿಶ್ವಾಸ" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    bn: {
        chant: "🔱 ওঁ নমঃ শিবায়",
        mrityunjayPrefix: "শ্রী ",
        highlight: "আয়ুষাচার্য গুরুজী",
        locationSuffix: "(ত্র্যম্বকেশ্বর, নাশিক)",
        descPart1: "ত্র্যম্বকেশ্বরে",
        descHighlight1: " বৈদিক পদ্ধতিতে কালসর্প দোষ পূজা, রুদ্রাভিষেক, নারায়ণ নাগবলি এবং অন্যান্য পবিত্র আচার অভিজ্ঞ ",
        descPart2: "পণ্ডিত জির",
        descHighlight2: " দ্বারা সম্পন্ন করা হয়।",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "১৫+ বছরের অভিজ্ঞতা" },
            { icon: "📿", label: "কালসর্প দোষ বিশেষজ্ঞ" },
            { icon: "🙏", label: "৫০০০+ পূজা সম্পন্ন" },
            { icon: "⭐", label: "৩৫০০+ পরিবারের বিশ্বাস" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
    pa: {
        chant: "🔱 ਓਮ ਨਮਹ ਸ਼ਿਵਾਯ",
        mrityunjayPrefix: "ਸ਼੍ਰੀ ",
        highlight: "ਆਯੁਸ਼ਾਚਾਰੀਆ ਗੁਰੂਜੀ",
        locationSuffix: "(ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ, ਨਾਸਿਕ)",
        descPart1: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਨਾਸਿਕ",
        descHighlight1: " ਵਿਖੇ ਵੈਦਿਕ ਵਿਧੀ ਨਾਲ ਕਾਲਸਰਪ ਦੋਸ਼ ਪੂਜਾ, ਰੁਦਰਾਭਿਸ਼ੇਕ, ਨਾਰਾਇਣ ਨਾਗਬਲੀ ਅਤੇ ਹੋਰ ਧਾਰਮਿਕ ਰਸਮਾਂ ਤਜਰਬੇਕਾਰ ",
        descPart2: "ਪੰਡਿਤ ਜੀ",
        descHighlight2: " ਦੁਆਰਾ ਸੰਪੰਨ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।",
        descPart3: "",
        badges: [
            { icon: "🔱", label: "15+ ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ" },
            { icon: "📿", label: "ਕਾਲਸਰਪ ਦੋਸ਼ ਮਾਹਰ" },
            { icon: "🙏", label: "5000+ ਪੂਜਾ ਸੰਪੰਨ" },
            { icon: "⭐", label: "3500+ ਪਰਿਵਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ" },
        ],
        bookBtn: "📿 Book Puja Now",
        callBtn: "📞 Call Now",
        scrollText: "Scroll to explore",
    },
};
export const INTRO_TRANSLATIONS: Record<HeroLangCode, {
    labelTop: string;
    h2Part1: string;
    h2Highlight: string;
    p1Part1: string;
    p1Highlight: string;
    p1Part2: string;
    p2Part1: string;
    p2P1: string;
    p2Part2: string;
    p2P2: string;
    p2Part3: string;
    p2P3: string;
    p2Part4: string;
    p3: string;
    btnAbout: string;
    btnServices: string;
    badgeRole: string;
    badgeName: string;
    statsExp: string;
    statsPujas: string;
    statsTrust: string;
    statsExpert: string;
}> = {
    hi: {
        labelTop: "🙏 हमारे गुरु जी",
        h2Part1: "त्र्यंबकेश्वर ज्योतिर्लिंग के ",
        h2Highlight: "अनुभवी वैदिक गुरु जी",
        p1Part1: "हमारे गुरु जी ",
        p1Highlight: "त्र्यंबकेश्वर, नाशिक",
        p1Part2: " के एक प्रतिष्ठित वैदिक आचार्य हैं जिन्हें लगभग 15+ वर्षों का धार्मिक अनुभव प्राप्त है। वे संस्कृत और वैदिक शास्त्रों के विद्वान हैं और उन्होंने वैदिक कर्मकांड में उच्च शिक्षा (PhD) प्राप्त की है।",
        p2Part1: "गुरु जी द्वारा ",
        p2P1: "कालसर्प दोष पूजा",
        p2Part2: ", ",
        p2P2: "रुद्राभिषेक",
        p2Part3: ", ",
        p2P3: "नारायण नागबली",
        p2Part4: ", त्रिपिंडी श्राद्ध और अन्य सभी वैदिक अनुष्ठान शास्त्रों के अनुसार पूर्ण विधि-विधान और शुद्ध संस्कृत मंत्रों के साथ सम्पन्न कराए जाते हैं।",
        p3: "अब तक गुरु जी 5000 से अधिक पूजाएं सम्पन्न करा चुके हैं और 3500 से अधिक परिवारों को भगवान शिव का आशीर्वाद प्राप्त कराने में मार्गदर्शन दे चुके हैं।",
        btnAbout: "गुरु जी के बारे में →",
        btnServices: "सभी पूजा सेवाएं देखें",
        badgeRole: "🔱 वैदिक आचार्य",
        badgeName: "श्री आयुषाचार्य गुरुजी",
        statsExp: "सालों का अनुभव",
        statsPujas: "पूजाएं सम्पन्न",
        statsTrust: "परिवारों का विश्वास",
        statsExpert: "वैदिक शास्त्र विशेषज्ञ",
    },
    en: {
        labelTop: "🙏 Our Guru Ji",
        h2Part1: "Experienced Vedic Guru at ",
        h2Highlight: "Trimbakeshwar Jyotirlinga",
        p1Part1: "Our Guru Ji is a highly respected Vedic Acharya in ",
        p1Highlight: "Trimbakeshwar, Nashik",
        p1Part2: ", with over 15+ years of spiritual experience. He is a scholar of Sanskrit and Vedic texts and holds higher education (PhD) in Vedic rituals.",
        p2Part1: "",
        p2P1: "Kalsarp Dosh Puja",
        p2Part2: ", ",
        p2P2: "Rudrabhishek",
        p2Part3: ", ",
        p2P3: "Narayan Nagbali",
        p2Part4: ", Tripindi Shradh, and all other Vedic rituals are performed by Guru Ji with complete adherence to Shastras and pure Sanskrit mantras.",
        p3: "So far, Guru Ji has completed over 5000 pujas and guided more than 3500 families in receiving the divine blessings of Lord Shiva.",
        btnAbout: "About Guru Ji →",
        btnServices: "View All Puja Services",
        badgeRole: "🔱 Vedic Acharya",
        badgeName: "Shri Ayushacharya Guruji",
        statsExp: "Years Experience",
        statsPujas: "Pujas Completed",
        statsTrust: "Families Trust",
        statsExpert: "Vedic Expert",
    },
    mr: {
        labelTop: "🙏 आमचे गुरु जी",
        h2Part1: "त्र्यंबकेश्वर ज्योतिर्लिंगाचे ",
        h2Highlight: "अनुभवी वैदिक गुरु जी",
        p1Part1: "आमचे गुरु जी ",
        p1Highlight: "त्र्यंबकेश्वर, नाशिक",
        p1Part2: " मधील एक प्रतिष्ठित वैदिक आचार्य आहेत ज्यांना सुमारे 15+ वर्षांचा धार्मिक अनुभव आहे. ते संस्कृत आणि वैदिक शास्त्रांचे अभ्यासक असून त्यांनी वैदिक कर्मकांडात उच्च शिक्षण (PhD) घेतले आहे.",
        p2Part1: "गुरु जी द्वारे ",
        p2P1: "कालसर्प दोष पूजा",
        p2Part2: ", ",
        p2P2: "रुद्राभिषेक",
        p2Part3: ", ",
        p2P3: "नारायण नागबळी",
        p2Part4: ", त्रिपिंडी श्राद्ध आणि इतर सर्व वैदिक अनुष्ठान शास्त्रानुसार पूर्ण विधीने व शुद्ध संस्कृत मंत्रांनी संपन्न केले जातात.",
        p3: "आत्तापर्यंत गुरु जींनी 5000 हून अधिक पूजा संपन्न केल्या आहेत आणि 3500 हून अधिक कुटुंबांना भगवान शिवाचा आशीर्वाद मिळवून देण्यात मार्गदर्शन केले आहे.",
        btnAbout: "गुरु जींबद्दल →",
        btnServices: "सर्व पूजा सेवा पहा",
        badgeRole: "🔱 वैदिक आचार्य",
        badgeName: "श्री आयुषाचार्य गुरुजी",
        statsExp: "वर्षांचा अनुभव",
        statsPujas: "पूजा संपन्न",
        statsTrust: "कुटुंबांचा विश्वास",
        statsExpert: "वैदिक शास्त्र तज्ञ",
    },
    gu: {
        labelTop: "🙏 અમારા ગુરુ જી",
        h2Part1: "ત્ર્યંબકેશ્વર જ્યોતિર્લિંગના ",
        h2Highlight: "અનુભવી વૈદિક ગુરુ જી",
        p1Part1: "અમારા ગુરુ જી ",
        p1Highlight: "ત્ર્યંબકેશ્વર, નાસિક",
        p1Part2: " ના એક પ્રતિષ્ઠિત વૈદિક આચાર્ય છે, જેમને આશરે 15+ વર્ષનો ધાર્મિક અનુભવ છે. તેઓ સંસ્કૃત અને વૈદિક શાસ્ત્રોના વિદ્વાન છે અને વૈદિક કર્મકાંડમાં ઉચ્ચ શિક્ષણ (PhD) ધરાવે છે.",
        p2Part1: "ગુરુ જી દ્વારા ",
        p2P1: "કાલસર્પ દોષ પૂજા",
        p2Part2: ", ",
        p2P2: "રુદ્રાભિષેક",
        p2Part3: ", ",
        p2P3: "નારાયણ નાગબલી",
        p2Part4: ", ત્રિપિંડી શ્રાદ્ધ અને અન્ય તમામ વૈદિક અનુષ્ઠાનો શાસ્ત્રો મુજબ સંપૂર્ણ િવિધ-વિધાન અને શુદ્ધ સંસ્કૃત મંત્રો સાથે સંપન્ન કરવામાં આવે છે.",
        p3: "અત્યાર સુધી ગુરુ જી 5000 થી વધુ પૂજાઓ સંપન્ન કરી ચૂક્યા છે અને 3500 થી વધુ પરિવારોને ભગવાન શિવનો આશીર્વાદ પ્રાપ્ત કરવામાં માર્ગદર્શન આપ્યું છે.",
        btnAbout: "ગુરુ જી વિશે →",
        btnServices: "બધી પૂજા સેવાઓ જુઓ",
        badgeRole: "🔱 વૈદિક આચાર્ય",
        badgeName: "શ્રી આયુષાચાર્ય ગુરુજી",
        statsExp: "વર્ષનો અનુભવ",
        statsPujas: "પૂજા સંપન્ન",
        statsTrust: "પરિવારોનો વિશ્વાસ",
        statsExpert: "વૈદિક શાસ્ત્ર નિષ્ણાત",
    },
    te: {
        labelTop: "🙏 మన గురూజీ",
        h2Part1: "త్రయంబకేశ్వర్ జ్యోతిర్లింగం యొక్క ",
        h2Highlight: "అనుభవజ్ఞులైన వేద గురూజీ",
        p1Part1: "మన గురూజీ ",
        p1Highlight: "త్రయంబకేశ్వర్, నాసిక్",
        p1Part2: " లో సుమారు 15+ సంవత్సరాల ఆధ్యాత్మిక అనుభవం ఉన్న ప్రతిష్టాత్మక వైదిక ఆచార్యులు. వారు సంస్కృతం మరియు వేద శాస్త్రాలలో పండితులు మరియు వేద ఆచారాలలో ఉన్నత విద్య (PhD) అభ్యసించారు.",
        p2Part1: "గురూజీ ద్వారా ",
        p2P1: "కాలసర్ప దోష పూజ",
        p2Part2: ", ",
        p2P2: "రుద్రాభిషేకం",
        p2Part3: ", ",
        p2P3: "నారాయణ నాగబలి",
        p2Part4: ", త్రిపిండి శ్రాద్ధం మరియు ఇతర అన్ని వైదిక ఆచారాలు శాస్త్రాల ప్రకారం స్వచ్ఛమైన సంస్కృత మంత్రాలతో నిర్వహించబడతాయి.",
        p3: "ఇప్పటి వరకు, గురూజీ 5000 కు పైగా పూజలు పూర్తి చేశారు మరియు భగవాన్ శివుని ఆశీర్వాదాలు పొందడంలో 3500 కి పైగా కుటుంబాలకు మార్గనిర్దేశం చేశారు.",
        btnAbout: "గురూజీ గురించి →",
        btnServices: "అన్ని పూజా సేవలను వీక్షించండి",
        badgeRole: "🔱 వైదిక ఆచార్యులు",
        badgeName: "శ్రీ ఆయుషాచార్య గురూజీ",
        statsExp: "సంవత్సరాల అనుభవం",
        statsPujas: "పూజలు పూర్తయ్యాయి",
        statsTrust: "కుటుంబాల నమ్మకం",
        statsExpert: "వేద శాస్త్ర నిపుణులు",
    },
    kn: {
        labelTop: "🙏 ನಮ್ಮ ಗುರೂಜಿ",
        h2Part1: "ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗದ ",
        h2Highlight: "ಅನುಭವಿ ವೈದಿಕ ಗುರೂಜಿ",
        p1Part1: "ನಮ್ಮ ಗುರೂಜಿ ",
        p1Highlight: "ತ್ರಯಂಬಕೇಶ್ವರ, ನಾಸಿಕ್",
        p1Part2: " ನಲ್ಲಿ ಸುಮಾರು 15+ ವರ್ಷಗಳ ಆಧ್ಯಾತ್ಮಿಕ ಅನುಭವವನ್ನು ಹೊಂದಿರುವ ಪ್ರತಿಷ್ಠಿತ ವೈದಿಕ ಆಚಾರ್ಯರಾಗಿದ್ದಾರೆ. ಅವರು ಸಂಸ್ಕೃತ ಮತ್ತು ವೈದಿಕ ಶಾಸ್ತ್ರಗಳ ವಿದ್ವಾಂಸರು ಮತ್ತು ವೈದಿಕ ವಿಧಿಗಳಲ್ಲಿ ಉನ್ನತ ಶಿಕ್ಷಣ (PhD) ಪಡೆದಿದ್ದಾರೆ.",
        p2Part1: "ಗುರೂಜಿ ಅವರಿಂದ ",
        p2P1: "ಕಾಳಸರ್ಪ ದೋಷ ಪೂಜೆ",
        p2Part2: ", ",
        p2P2: "ರುದ್ರಾಭಿಷೇಕ",
        p2Part3: ", ",
        p2P3: "ನಾರಾಯಣ ನಾಗಬಲಿ",
        p2Part4: ", ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ ಮತ್ತು ಇತರ ಎಲ್ಲಾ ವೈದಿಕ ವಿಧಿಗಳು ಶಾಸ್ತ್ರಗಳ ಪ್ರಕಾರ ಶುದ್ಧ ಸಂಸ್ಕೃತ ಮಂತ್ರಗಳೊಂದಿಗೆ ನೆರವೇರಿಸಲ್ಪಡುತ್ತವೆ.",
        p3: "ಇದುವರೆಗೆ ಗುರೂಜಿ 5000 ಕ್ಕೂ ಹೆಚ್ಚು ಪೂಜೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ ಮತ್ತು 3500 ಕ್ಕೂ ಹೆಚ್ಚು ಕುಟುಂಬಗಳಿಗೆ ಭಗವಾನ್ ಶಿವನ ಆಶೀರ್ವಾದ ಪಡೆಯಲು ಮಾರ್ಗದರ್ಶನ ನೀಡಿದ್ದಾರೆ.",
        btnAbout: "ಗುರೂಜಿ ಬಗ್ಗೆ →",
        btnServices: "ಎಲ್ಲಾ ಪೂಜಾ ಸೇವೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
        badgeRole: "🔱 ವೈದಿಕ ಆಚಾರ್ಯ",
        badgeName: "ಶ್ರೀ ಆಯುಷಾಚಾರ್ಯ ಗುರೂಜಿ",
        statsExp: "ವರ್ಷಗಳ ಅನುಭವ",
        statsPujas: "ಪೂಜೆಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ",
        statsTrust: "ಕುಟುಂಬಗಳ ವಿಶ್ವಾಸ",
        statsExpert: "ವೈದಿಕ ಶಾಸ್ತ್ರ ತಜ್ಞರು",
    },
    bn: {
        labelTop: "🙏 আমাদের গুরুজী",
        h2Part1: "ত্র্যম্বকেশ্বর জ্যোতির্লিঙ্গের ",
        h2Highlight: "অভিজ্ঞ বৈদিক গুরুজী",
        p1Part1: "আমাদের গুরুজী ",
        p1Highlight: "ত্র্যম্বকেশ্বর, নাশিক",
        p1Part2: "-এর একজন অত্যন্ত সম্মানিত বৈদিক আচার্য, যার ১৫+ বছরের আধ্যাত্মিক অভিজ্ঞতা রয়েছে। তিনি সংস্কৃত ও বৈদিক শাস্ত্রের পাণ্ডিত্য অর্জন করেছেন এবং বৈদিক আচারে উচ্চশিক্ষা (PhD) পেয়েছেন।",
        p2Part1: "গুরুজীর দ্বারা ",
        p2P1: "কালসর্প দোষ পূজা",
        p2Part2: ", ",
        p2P2: "রুদ্রাভিষেক",
        p2Part3: ", ",
        p2P3: "নারায়ণ নাগবলি",
        p2Part4: ", ত্রিপিন্ডি শ্রাদ্ধ এবং অন্যান্য সমস্ত বৈদিক আচার শাস্ত্র অনুযায়ী শুদ্ধ সংস্কৃত মন্ত্রের সাথে সম্পন্ন করা হয়।",
        p3: "এপর্যন্ত, গুরুজী ৫০০০-এর বেশি পূজা সম্পন্ন করেছেন এবং ৩৫০০-এর বেশি পরিবারকে ভগবান শিবের আশীর্বাদ পেতে সাহায্য করেছেন।",
        btnAbout: "গুরুজী সম্পর্কে →",
        btnServices: "সমস্ত পূজা পরিষেবা দেখুন",
        badgeRole: "🔱 বৈদিক আচার্য",
        badgeName: "শ্রী আয়ুষাচার্য গুরুজী",
        statsExp: "বছরের অভিজ্ঞতা",
        statsPujas: "পূজা সম্পন্ন",
        statsTrust: "পরিবারের বিশ্বাস",
        statsExpert: "বৈদিক শাস্ত্র বিশেষজ্ঞ",
    },
    pa: {
        labelTop: "🙏 ਸਾਡੇ ਗੁਰੂ ਜੀ",
        h2Part1: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਜਯੋਤਿਰਲਿੰਗ ਦੇ ",
        h2Highlight: "ਤਜਰਬੇਕਾਰ ਵੈਦਿਕ ਗੁਰੂ ਜੀ",
        p1Part1: "ਸਾਡੇ ਗੁਰੂ ਜੀ ",
        p1Highlight: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ, ਨਾਸਿਕ",
        p1Part2: " ਦੇ ਇੱਕ ਮੰਨੇ-ਪ੍ਰਮੰਨੇ ਵੈਦਿਕ ਆਚਾਰੀਆ ਹਨ, ਜਿਨ੍ਹਾਂ ਦਾ ਲਗਭਗ 15+ ਸਾਲਾਂ ਦਾ ਧਾਰਮਿਕ ਤਜਰਬਾ ਹੈ। ਉਹ ਸੰਸਕ੍ਰਿਤ ਅਤੇ ਵੈਦਿਕ ਗ੍ਰੰਥਾਂ ਦੇ ਵਿਦਵਾਨ ਹਨ ਅਤੇ ਵੈਦਿਕ ਰਸਮਾਂ ਵਿੱਚ ਉੱਚ ਸਿੱਖਿਆ (PhD) ਪ੍ਰਾਪਤ ਹਨ।",
        p2Part1: "ਗੁਰੂ ਜੀ ਦੁਆਰਾ ",
        p2P1: "ਕਾਲਸਰਪ ਦੋਸ਼ ਪੂਜਾ",
        p2Part2: ", ",
        p2P2: "ਰੁਦਰਾਭਿਸ਼ੇਕ",
        p2Part3: ", ",
        p2P3: "ਨਾਰਾਇਣ ਨਾਗਬਲੀ",
        p2Part4: ", ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਅਤੇ ਹੋਰ ਸਾਰੇ ਵੈਦਿਕ ਅਨੁਸ਼ਠਾਨ ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਸ਼ੁੱਧ ਸੰਸਕ੍ਰਿਤ ਮੰਤਰਾਂ ਨਾਲ ਸੰਪੰਨ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।",
        p3: "ਹੁਣ ਤੱਕ ਗੁਰੂ ਜੀ 5000 ਤੋਂ ਵੱਧ ਪੂਜਾ ਸੰਪੰਨ ਕਰਵਾ ਚੁੱਕੇ ਹਨ ਅਤੇ 3500 ਤੋਂ ਵੱਧ ਪਰਿਵਾਰਾਂ ਨੂੰ ਭਗਵਾਨ ਸ਼ਿਵ ਦਾ ਆਸ਼ੀਰਵਾਦ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਮਾਰਗਦਰਸ਼ਨ ਕਰ ਚੁੱਕੇ ਹਨ।",
        btnAbout: "ਗੁਰੂ ਜੀ ਬਾਰੇ →",
        btnServices: "ਸਾਰੀਆਂ ਪੂਜਾ ਸੇਵਾਵਾਂ ਵੇਖੋ",
        badgeRole: "🔱 ਵੈਦਿਕ ਆਚਾਰੀਆ",
        badgeName: "ਸ਼੍ਰੀ ਆਯੁਸ਼ਾਚਾਰੀਆ ਗੁਰੂਜੀ",
        statsExp: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ",
        statsPujas: "ਪੂਜਾ ਸੰਪੰਨ",
        statsTrust: "ਪਰਿਵਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ",
        statsExpert: "ਵੈਦਿਕ ਸ਼ਾਸਤਰ ਮਾਹਰ",
    },
};
export const FEATURED_PUJAS_TRANSLATIONS: Record<HeroLangCode, {
    sectionBadge: string;
    sectionH2Part1: string;
    sectionH2Highlight: string;
    sectionDesc: string;
    pujas: {
        kalsarp: {
            badge: string;
            title: string;
            paras: string[];
            guruLine: string;
            benefits: string[];
            btnLabel: string;
        };
        narayanNagbali: {
            badge: string;
            title: string;
            paras: string[];
            guruLine: string;
            benefits: string[];
            btnLabel: string;
        };
        pitraDosh: {
            badge: string;
            title: string;
            paras: string[];
            guruLine: string;
            benefits: string[];
            btnLabel: string;
        };
        tripindiShradh: {
            badge: string;
            title: string;
            paras: string[];
            guruLine: string;
            benefits: string[];
            btnLabel: string;
        };
    };
}> = {
    hi: {
        sectionBadge: "🔱 हमारी प्रमुख पूजा सेवाएं",
        sectionH2Part1: "त्र्यंबकेश्वर में ",
        sectionH2Highlight: "वैदिक अनुष्ठान",
        sectionDesc: "अनुभवी पंडित जी द्वारा शास्त्र-सम्मत विधि से सम्पन्न कराई जाने वाली प्रमुख पूजाएं — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 ग्रह दोष निवारण",
                title: "काल सर्प दोष पूजा",
                paras: [
                    "काल सर्प दोष तब बनता है जब कुंडली में सभी ग्रह राहु और केतु के बीच आ जाते हैं। इस दोष के कारण व्यक्ति के जीवन में अनेक बाधाएं, आर्थिक समस्याएं, स्वास्थ्य परेशानियां और मानसिक तनाव उत्पन्न होता है।",
                    "यह दोष करियर, विवाह, संतान सुख और समग्र जीवन की प्रगति पर गहरा नकारात्मक प्रभाव डालता है। त्र्यंबकेश्वर, नाशिक इस दोष के निवारण के लिए सर्वश्रेष्ठ तीर्थ स्थल माना जाता है।"
                ],
                guruLine: "हमारे गुरु जी वेदों और शास्त्रों के अनुसार पूरे विधि-विधान से काल सर्प दोष पूजा सम्पन्न कराते हैं।",
                benefits: [
                    "जीवन की प्रमुख बाधाओं का निवारण होता है",
                    "मानसिक शांति और सकारात्मक ऊर्जा प्राप्त होती है",
                    "राहु-केतु के दुष्प्रभाव से मुक्ति मिलती है",
                    "करियर, विवाह और संतान सुख में वृद्धि आती है"
                ],
                btnLabel: "पूजा बुक करें"
            },
            narayanNagbali: {
                badge: "🪔 पितृ शांति",
                title: "नारायण नागबली पूजा",
                paras: [
                    "नारायण नागबली पूजा एक विशेष वैदिक अनुष्ठान है जो पितृ दोष, नाग दोष और अकाल मृत्यु से पीड़ित आत्माओं की मुक्ति एवं शांति के लिए किया जाता है। यह पूजा केवल त्र्यंबकेश्वर, नाशिक में की जाती है।",
                    "इस तीन दिवसीय अनुष्ठान में नारायण बली (अतृप्त आत्मा की शांति) और नागबली (नाग दोष निवारण) दोनों विधियां एक साथ सम्पन्न की जाती हैं। यह पूजा परिवार में वंश वृद्धि, सुख-शांति और समृद्धि लाती है।"
                ],
                guruLine: "हमारे गुरु जी इस पूजा को तीन दिवसीय विधि से शुद्ध संस्कृत मंत्रों एवं पूर्ण शास्त्र-सम्मत तरीके से कराते हैं।",
                benefits: [
                    "पितृ दोष और नाग दोष का प्रभावशाली निवारण",
                    "अतृप्त आत्माओं को शांति एवं मोक्ष की प्राप्ति",
                    "परिवार में वंश वृद्धि और संतान सुख की प्राप्ति",
                    "जीवन में सुख, शांति और समृद्धि का आगमन होता है"
                ],
                btnLabel: "पूजा बुक करें"
            },
            pitraDosh: {
                badge: "🙏 पूर्वज शांति",
                title: "पितृ दोष पूजा",
                paras: [
                    "पितृ दोष तब उत्पन्न होता है जब पूर्वजों को उचित अंतिम संस्कार, श्राद्ध या तर्पण नहीं मिलता अथवा उनकी अतृप्त इच्छाएं रह जाती हैं। इसके प्रभाव से परिवार में विघ्न, संतान बाधा और वैवाहिक कठिनाइयां आती हैं।",
                    "पितृ दोष के कारण व्यापार में हानि, शिक्षा में बाधा और जीवन में सतत संघर्ष बना रहता है। त्र्यंबकेश्वर में पितृ दोष निवारण पूजा एवं त्रिपिंडी श्राद्ध से इस दोष का प्रभावशाली समाधान होता है।"
                ],
                guruLine: "गुरु जी पितृ दोष पूजा, त्रिपिंडी श्राद्ध एवं नारायण बली अनुष्ठान के माध्यम से पूर्वजों की आत्मा को शांति प्रदान कराते हैं।",
                benefits: [
                    "पूर्वजों की आत्मा को शांति और मोक्ष की प्राप्ति",
                    "परिवार में चल रही बाधाओं का निवारण होता है",
                    "संतान सुख, वैवाहिक जीवन और व्यापार में शुभ फल मिलता है",
                    "पितृ आशीर्वाद से जीवन में उन्नति और सफलता आती है"
                ],
                btnLabel: "पूजा बुक करें"
            },
            tripindiShradh: {
                badge: "🙏 पितृ शांति अनुष्ठान",
                title: "त्रिपिंडी श्राद्ध पूजा",
                paras: [
                    "त्रिपिंडी श्राद्ध एक विशेष वैदिक अनुष्ठान है जो पितृ दोष के निवारण और पूर्वजों की आत्मा की शांति के लिए किया जाता है। जब परिवार के पूर्वजों को उचित श्राद्ध, तर्पण या अंतिम संस्कार नहीं मिल पाता, तब उनकी आत्मा की अशांति के कारण जीवन में कई प्रकार की बाधाएं उत्पन्न हो सकती हैं।",
                    "त्र्यंबकेश्वर में गोदावरी तट पर किया जाने वाला त्रिपिंडी श्राद्ध अत्यंत प्रभावशाली माना जाता है। इस अनुष्ठान के माध्यम से पितृ दोष का निवारण होता है और पूर्वजों की आत्मा को शांति एवं संतुष्टि प्राप्त होती है।"
                ],
                guruLine: "गुरु जी त्रिपिंडी श्राद्ध पूजा को वैदिक विधि और मंत्रों के साथ सम्पन्न कराते हैं जिससे पितृ दोष का प्रभाव कम होता है और पूर्वजों की आत्मा को शांति मिलती है।",
                benefits: [
                    "पितृ दोष से मुक्ति प्राप्त होती है",
                    "पूर्वजों की आत्मा को शांति और संतुष्टि मिलती है",
                    "परिवार में आ रही बाधाएं और कष्ट दूर होते हैं",
                    "संतान सुख, वैवाहिक जीवन और आर्थिक उन्नति के मार्ग खुलते हैं"
                ],
                btnLabel: "पूजा बुक करें"
            }
        }
    },
    en: {
        sectionBadge: "🔱 Our Featured Pujas",
        sectionH2Part1: "Vedic Rituals in ",
        sectionH2Highlight: "Trimbakeshwar",
        sectionDesc: "Prominent pujas performed by experienced Pandit Ji with authentic scriptural methods — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 Graha Dosh Nivaran",
                title: "Kalsarp Dosh Puja",
                paras: [
                    "Kalsarp Dosh is formed when all planets come between Rahu and Ketu in the birth chart. This dosh causes many obstacles in a person's life, financial problems, health issues, and mental stress.",
                    "This dosh has a profound negative impact on career, marriage, happiness of children, and overall life progress. Trimbakeshwar, Nashik is considered the best pilgrimage site for the remedy of this dosh."
                ],
                guruLine: "Our Guru Ji performs the complete Kalsarp Dosh Puja with full rituals according to the Vedas and Shastras.",
                benefits: [
                    "Eradication of major life obstacles",
                    "Attainment of mental peace and positive energy",
                    "Freedom from the malefic effects of Rahu-Ketu",
                    "Enhancement in career, marriage, and childbirth happiness"
                ],
                btnLabel: "Book Puja"
            },
            narayanNagbali: {
                badge: "🪔 Ancestral Peace",
                title: "Narayan Nagbali Puja",
                paras: [
                    "Narayan Nagbali Puja is a special Vedic ritual performed for the liberation and peace of souls suffering from Pitra Dosh, Nag Dosh, and untimely death. This puja is performed solely in Trimbakeshwar, Nashik.",
                    "In this three-day ritual, both Narayan Bali (for the peace of unsatisfied souls) and Nagbali (for Nag Dosh remedy) methods are performed together. This puja brings lineage growth, peace, and prosperity to the family."
                ],
                guruLine: "Our Guru Ji performs this three-day puja with pure Sanskrit mantras and completely scriptural methods.",
                benefits: [
                    "Effective remedy for Pitra Dosh and Nag Dosh",
                    "Attainment of peace and salvation for unsatisfied souls",
                    "Lineage growth and happiness of children in the family",
                    "Arrival of happiness, peace, and prosperity in life"
                ],
                btnLabel: "Book Puja"
            },
            pitraDosh: {
                badge: "🙏 Ancestor Pacification",
                title: "Pitra Dosh Puja",
                paras: [
                    "Pitra Dosh arises when ancestors do not receive proper funeral rites, Shradh, or Tarpan, or when their unfulfilled desires remain. Consequently, obstacles, child-bearing difficulties, and marital hardships plague the family.",
                    "Due to Pitra Dosh, losses in business, obstacles in education, and continuous struggles in life persist. Pitra Dosh Nivaran Puja and Tripindi Shradh in Trimbakeshwar offer a highly effective solution to this flaw."
                ],
                guruLine: "Guru Ji grants peace to the souls of ancestors through Pitra Dosh Puja, Tripindi Shradh, and Narayan Bali rituals.",
                benefits: [
                    "Attainment of peace and salvation for the souls of ancestors",
                    "Eradication of ongoing obstacles within the family",
                    "Auspicious results in childbearing, marital life, and business",
                    "Progress and success in life through ancestral blessings"
                ],
                btnLabel: "Book Puja"
            },
            tripindiShradh: {
                badge: "🙏 Pitra Shanti Ritual",
                title: "Tripindi Shradh Puja",
                paras: [
                    "Tripindi Shradh is a special Vedic ritual performed to alleviate Pitra Dosh and bring peace to ancestral souls. When the ancestors of a family do not receive proper Shradh, Tarpan, or funeral rites, the unrest of their souls can cause various obstacles in life.",
                    "Tripindi Shradh performed on the banks of the Godavari in Trimbakeshwar is deemed highly effective. Through this ritual, Pitra Dosh is neutralized, and the souls of ancestors achieve peace and satisfaction."
                ],
                guruLine: "Guru Ji performs Tripindi Shradh Puja with Vedic methods and mantras, which mitigates the impact of Pitra Dosh and bestows peace to ancestors' souls.",
                benefits: [
                    "Liberation from Pitra Dosh is achieved",
                    "Ancestral souls receive peace and satisfaction",
                    "Obstacles and hardships affecting the family are dispelled",
                    "Avenues for parenthood, marital life, and financial progress open up"
                ],
                btnLabel: "Book Puja"
            }
        }
    },
    mr: {
        sectionBadge: "🔱 आमच्या प्रमुख पूजा सेवा",
        sectionH2Part1: "त्र्यंबकेश्वरमध्ये ",
        sectionH2Highlight: "वैदिक अनुष्ठान",
        sectionDesc: "अनुभवी पंडित जी द्वारे शास्त्रसंमत विधीने संपन्न केल्या जाणार्‍या प्रमुख पूजा — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 ग्रह दोष निवारण",
                title: "काल सर्प दोष पूजा",
                paras: [
                    "काल सर्प दोष तेव्हा निर्माण होतो जेव्हा कुंडलीत सर्व ग्रह राहू आणि केतूच्या मध्ये येतात. या दोषामुळे व्यक्तीच्या जीवनात अनेक अडथळे, आर्थिक समस्या, आरोग्याच्या समस्या आणि मानसिक तणाव निर्माण होतो.",
                    "हा दोष करिअर, विवाह, संतती सुख आणि एकूण जीवनाच्या प्रगतीवर खोल नकारात्मक प्रभाव टाकतो. त्र्यंबकेश्वर, नाशिक हे या दोषाच्या निवारणासाठी सर्वोत्तम तीर्थक्षेत्र मानले जाते."
                ],
                guruLine: "आमचे गुरुजी वेद आणि शास्त्रानुसार काल सर्प दोष पूजा संपूर्ण विधीने संपन्न करतात.",
                benefits: [
                    "जीवनातील प्रमुख अडथळे दूर होतात",
                    "मानसिक शांती आणि सकारात्मक उर्जा मिळते",
                    "राहू-केतूच्या दुष्ट प्रभावातून मुक्ती मिळते",
                    "करिअर, विवाह आणि संतती सुखात वाढ होते"
                ],
                btnLabel: "पूजा बुक करा"
            },
            narayanNagbali: {
                badge: "🪔 पितृ शांती",
                title: "नारायण नागबळी पूजा",
                paras: [
                    "नारायण नागबळी पूजा एक विशेष वैदिक अनुष्ठान आहे जे पितृ दोष, नाग दोष आणि अकाली मृत्यूनंतर दुःख भोगत असलेल्या आत्म्यांच्या मुक्ती आणि शांतीसाठी केले जाते. ही पूजा केवळ त्र्यंबकेश्वर, नाशिकमध्येच केली जाते.",
                    "या तीन दिवसीय अनुष्ठानात नारायण बळी (अतृप्त आत्म्यांची शांती) आणि नागबळी (नाग दोष निवारण) या दोन्ही विधी एकत्रितपणे केल्या जातात. ही पूजा कुटुंबात वंशवृद्धी, সুখ-शांती आणि समृद्धी आणते."
                ],
                guruLine: "आमचे गुरुजी ही पूजा तीन दिवसीय पद्धतीने शुद्ध संस्कृत मंत्रांनी आणि पूर्ण शास्त्रसंमत मार्गाने करतात.",
                benefits: [
                    "पितृ दोष आणि नाग दोषाचे प्रभावी निवारण",
                    "अतृप्त आत्म्यांना शांती आणि मोक्षाची प्राप्ती",
                    "कुटुंबात वंशवृद्धी आणि संतती सुखाची प्राप्ती",
                    "जीवनात सुख, शांती आणि समृद्धीचे आगमन होते"
                ],
                btnLabel: "पूजा बुक करा"
            },
            pitraDosh: {
                badge: "🙏 पूर्वज शांती",
                title: "पितृ दोष पूजा",
                paras: [
                    "पितृ दोष तेव्हा उत्पन्न होतो जेव्हा पूर्वजांना योग्य अंत्यसंस्कार, श्राद्ध किंवा तर्पण मिळत नाही किंवा त्यांच्या अतृप्त इच्छा राहून जातात. याच्या प्रभावाने कुटुंबात বিঘ्न (विघ्न), संततीमध्ये अडचण आणि वैवाहिक अडचणी येतात.",
                    "पितृ दोषामुळे व्यवसायात नुकसान, शिक्षणात अडथळे आणि जीवनात सतत संघर्ष चालू राहतो. त्र्यंबकेश्वरमध्ये पितृ दोष निवारण पूजा आणि त्रिपिंडी श्राद्ध या दोषासाठी अत्यंत प्रभावी उपाय आहे."
                ],
                guruLine: "गुरुजी पितृ दोष पूजा, त्रिपिंडी श्राद्ध आणि नारायण बळी अनुष्ठानांद्वारे पूर्वजांच्या আত্ম्यांना शांती प्रदान करतात.",
                benefits: [
                    "पूर्वजांच्या आत्म्यांना शांती आणि मोक्षाची प्राप्ती",
                    "कुटुंबातील चालू असलेल्या अडथळ्यांचे निवारण होते",
                    "संतती सुख, वैवाहिक जीवन आणि व्यापारात शुभ फळ मिळते",
                    "पितृ आशीर्वादाने जीवनात प्रगती आणि यश येते"
                ],
                btnLabel: "पूजा बुक करा"
            },
            tripindiShradh: {
                badge: "🙏 पितृ शांती अनुष्ठान",
                title: "त्रिपिंडी श्राद्ध पूजा",
                paras: [
                    "त्रिपिंडी श्राद्ध एक विशेष वैदिक अनुष्ठान आहे जे पितृ दोष निवारण आणि पूर्वजांच्या आत्म्याला शांती मिळवून देण्यासाठी केले जाते. जेव्हा कुटुंबातील पूर्वजांना योग्य श्राद्ध, तर्पण किंवा अंत्यसंस्कार मिळू शकत नाही, तेव्हा त्यांच्या आत्म्याच्या अस्वस्थतेमुळे जीवनात अनेक प्रकारचे अडथळे निर्माण होऊ शकतात.",
                    "गोदावरीच्या काठावर त्र्यंबकेश्वरमध्ये केले जाणारे त्रिपिंडी श्राद्ध अत्यंत प्रभावी मानले जाते. या विधीद्वारे पितृ दोषाचे निवारण होते आणि पूर्वजांच्या आत्म्याला शांती आणि समाधान मिळते."
                ],
                guruLine: "गुरुजी वैदिक पद्धती आणि मंत्रांसह त्रिपिंडी श्राद्ध पूजा करतात, ज्यामुळे पितृ दोषाचा प्रभाव कमी होतो आणि पूर्वजांच्या आत्म्याला शांती मिळते.",
                benefits: [
                    "पितृ दोषापासून मुक्ती मिळते",
                    "पूर्वजांच्या आत्म्याला शांती आणि समाधान मिळते",
                    "कुटुंबात येणारे अडथळे आणि संकटे दूर होतात",
                    "संतती प्राप्ती, वैवाहिक जीवन आणि आर्थिक प्रगतीचे मार्ग मोकळे होतात"
                ],
                btnLabel: "पूजा बुक करा"
            }
        }
    },
    gu: {
        sectionBadge: "🔱 અમારી મુખ્ય પૂજા સેવાઓ",
        sectionH2Part1: "ત્ર્યંબકેશ્વરમાં ",
        sectionH2Highlight: "વૈદિક અનુષ્ઠાન",
        sectionDesc: "અનુભવી પંડિત જી દ્વારા શાસ્ત્ર-સંમત પદ્ધતિથી સંપન્ન કરાવવામાં આવતી મુખ્ય પૂજાઓ — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 ગ્રહ દોષ નિવારણ",
                title: "કાલ સર્પ દોષ પૂજા",
                paras: [
                    "કાલ સર્પ દોષ ત્યારે બને છે જ્યારે કુંડળીમાં બધા જ ગ્રહો રાહુ અને કેતુ વચ્ચે આવી જાય છે. આ દોષના કારણે વ્યક્તિના જીવનમાં અનેક અવરોધો, આર્થિક સમસ્યાઓ, સ્વાસ્થ્ય સંબંધિત મુશ્કેલીઓ અને માનસિક તણાવ ઉત્પન્ન થાય છે.",
                    "આ દોષ કરિયર, લગ્ન, સંતાન સુખ અને સમગ્ર જીવનની પ્રગતિ પર ઊંડી નકારાત્મક અસર કરે છે. ત્ર્યંબકેશ્વર, નાસિકને આ દોષના નિવારણ માટે સર્વશ્રેષ્ઠ તીર્થસ્થળ માનવામાં આવે છે."
                ],
                guruLine: "અમારા ગુરુજી વેદો અને શાસ્ત્રો મુજબ સંપૂર્ણ વિધિ-વિધાનથી કાલ સર્પ દોષ પૂજા સંપન્ન કરાવે છે.",
                benefits: [
                    "જીવનના મુખ્ય અવરોધો દૂર થાય છે",
                    "માનસિક શાંતિ અને સકારાત્મક ઉર્જા પ્રાપ્ત થાય છે",
                    "રાહુ-કેતુના ખરાબ પ્રભાવોમાંથી મુક્તિ મળે છે",
                    "કરિયર, લગ્ન અને સંતાન સુખમાં વૃદ્ધિ થાય છે"
                ],
                btnLabel: "પૂજા બુક કરો"
            },
            narayanNagbali: {
                badge: "🪔 પિતૃ શાંતિ",
                title: "નારાયણ નાગબલી પૂજા",
                paras: [
                    "નારાયણ નાગબલી પૂજા એક વિશેષ વૈદિક અનુષ્ઠાન છે જે પિતૃ દોષ, નાગ દોષ અને અકાળ મૃત્યુથી પીડાતા આત્માઓની મુક્તિ અને શાંતિ માટે કરવામાં આવે છે. આ પૂજા માત્ર ત્ર્યંબકેશ્વર, નાસિકમાં જ કરવામાં આવે છે.",
                    "આ ત્રણ-દિવસીય અનુષ્ઠાનમાં નારાયણ બલી (અતૃપ્ત આત્માની શાંતિ) અને નાગબલી (નાગ દોષ નિવારણ) બંને વિધિઓ એકસાથે કરવામાં આવે છે. આ પૂજા પરિવારમાં વંશ વૃદ્ધિ, સુખ-શાંતિ અને સમૃદ્ધિ લાવે છે."
                ],
                guruLine: "અમારા ગુરુજી આ પૂજાને ત્રણ-દિવસીય વિધિથી, શુદ્ધ સંસ્કૃત મંત્રો અને ્પૂર્ણ શાસ્ત્ર-સંમત પદ્ધતિથી કરાવે છે.",
                benefits: [
                    "પિતૃ દોષ અને નાગ દોષનું અસરકારક નિવારણ",
                    "અતૃપ્ત આત્માઓને શાંતિ અને મોક્ષની પ્રાપ્તિ",
                    "પરિવારમાં વંશ વૃદ્ધિ અને સંતાન સુખની પ્રાપ્તિ",
                    "જીવનમાં સુખ, શાંતિ અને સમૃદ્ધિનું આગમન થાય છે"
                ],
                btnLabel: "પૂજા બુક કરો"
            },
            pitraDosh: {
                badge: "🙏 પૂર્વજ શાંતિ",
                title: "પિતૃ દોષ પૂજા",
                paras: [
                    "પિતૃ દોષ ત્યારે ઉદ્ભવે છે જ્યારે પૂર્વજોને યોગ્ય અંતિમ સંસ્કાર, શ્રાદ્ધ અથવા તર્પણ ન મળે અથવા તેમની અતૃપ્ત ઇચ્છાઓ રહી જાય છે. તેના પ્રભાવથી પરિવારમાં વિઘ્નો, સંતાનમાં બાધા અને લગ્નમાં મુશ્કેલીઓ આવે છે.",
                    "પિતૃ દોષને લીધે વેપારમાં નુકસાન, શિક્ષણમાં બાધા અને જીવનમાં સતત સંઘર્ષ રહે છે. ત્ર્યંબકેશ્વરમાં પિતૃ દોષ નિવારણ પૂજા અને ત્રિપિંડી શ્રાદ્ધ આ દોષનો અત્યંત અસરકારક ઉકેલ છે."
                ],
                guruLine: "ગુરુજી પિતૃ દોષ પૂજા, ત્રિપિંડી શ્રાદ્ધ અને નારાયણ બલી અનુષ્ઠાન દ્વારા પૂર્વજોના આત્માને શાંતિ પ્રદાન કરાવે છે.",
                benefits: [
                    "પૂર્વજોના આત્માઓને શાંતિ અને મોક્ષની પ્રાપ્તિ",
                    "પરિવારમાં ચાલતા અવરોધોનું નિવારણ થાય છે",
                    "સંતાન સુખ, વૈવાહિક જીવન અને વેપારમાં શુભ ફળ મળે છે",
                    "પિતૃ આશીર્વાદથી જીવનમાં પ્રગતિ અને સફળતા આવે છે"
                ],
                btnLabel: "પૂજા બુક કરો"
            },
            tripindiShradh: {
                badge: "🙏 પિતૃ શાંતિ અનુષ્ઠાન",
                title: "ત્રિપિંડી શ્રાદ્ધ પૂજા",
                paras: [
                    "ત્રિપિંડી શ્રાદ્ધ એ એક વિશેષ વૈદિક અનુષ્ઠાન છે જે પિતૃદોષના નિવારણ માટે અને પૂર્વજોના આત્માની શાંતિ માટે કરવામાં આવે છે. જ્યારે પરિવારના પૂર્વજોને યોગ્ય શ્રાદ્ધ, તર્પણ અથવા અંતિમ સંસ્કાર નથી મળતા, ત્યારે તેમની આત્માની અશાંતિને કારણે જીવનમાં અનેક પ્રકારના અવરોધો ઊભા થઈ શકે છે.",
                    "ત્ર્યંબકેશ્વરમાં ગોદાવરી નદીના કાંઠે કરવામાં આવતું ત્રિપિંડી શ્રાદ્ધ અત્યંત અસરકારક માનવામાં આવે છે. આ અનુષ્ઠાન દ્વારા પિતૃદોષ દૂર થાય છે અને પૂર્વજોના આત્માને શાંતિ અને સંતોષ મળે છે."
                ],
                guruLine: "ગુરુજી વૈદિક વિધિઓ અને મંત્રો સાથે ત્રિપિંડી શ્રાદ્ધ પૂજા કરે છે, જે પિતૃદોષની અસરને ઘટાડે છે અને પૂર્વજોના આત્માને શાંતિ અર્પે છે.",
                benefits: [
                    "પિતૃ દોષમાંથી મુક્તિ મળે છે",
                    "પૂર્વજોના આત્માઓને શાંતિ અને સંતોષ મળે છે",
                    "પરિવારમાં આવતા અવરોધો અને કષ્ટો દૂર થાય છે",
                    "સંતાન પ્રાપ્તિ, વિવાહિત જીવન અને આર્થિક પ્રગતિના માર્ગો ખુલે છે"
                ],
                btnLabel: "પૂજા બુક કરો"
            }
        }
    },
    te: {
        sectionBadge: "🔱 మా ప్రముఖ పూజా సేవలు",
        sectionH2Part1: "త్రయంబకేశ్వర్‌లో ",
        sectionH2Highlight: "వేద ఆచారాలు",
        sectionDesc: "అనుభవజ్ఞులైన గురూజీలచే శాస్త్రీయ పద్ధతిలో నిర్వహించబడే ముఖ్యమైన పూజలు — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 గ్రహ దోష నివారణ",
                title: "కాలసర్ప దోష పూజ",
                paras: [
                    "జాతకంలో అన్ని గ్రహాలు రాహు కేతువుల మధ్యలోకి వచ్చినప్పుడు కాలసర్ప దోషం ఏర్పడుతుంది. ఈ దోషం ఒక వ్యక్తి జీవితంలో అనేక అడ్డంకులు, ఆర్థిక సమస్యలు, ఆరోగ్య సమస్యలు మరియు మానసిక ఒత్తిడిని కలిగిస్తుంది.",
                    "ఈ దోషం కెరీర్, వివాహం, పిల్లల ఆనందం మరియు మొత్తం జీవిత పురోగతిపై తీవ్ర ప్రతికూల ప్రభావాన్ని చూపుతుంది. త్రయంబకేశ్వర్, నాసిక్ ఈ దోష నివారణకు అత్యంత పవిత్రమైన పుణ్యక్షేత్రంగా పరిగణించబడుతుంది."
                ],
                guruLine: "మన గురూజీ వేదాలు, శాస్త్రాల ప్రకారం పూర్తి ఆచారాలతో కాలసర్ప దోష పూజను నిర్వహిస్తారు.",
                benefits: [
                    "జీవితపు ప్రధాన అడ్డంకులు తొలగిపోతాయి",
                    "మానసిక శాంతి మరియు సానుకూల శక్తి లభిస్తుంది",
                    "రాహు-కేతువుల దుష్ప్రభావాల నుండి ఉపశమనం లభిస్తుంది",
                    "వృత్తి, వివాహం మరియు పిల్లల ఆనందంలో వృద్ధి వస్తుంది"
                ],
                btnLabel: "పూజ బుక్ చేయండి"
            },
            narayanNagbali: {
                badge: "🪔 పితృ శాంతి",
                title: "నారాయణ నాగబలి పూజ",
                paras: [
                    "నారాయణ నాగబలి పూజ అనేది పితృ దోషం, నాగ దోషం మరియు అకాల మరణం వల్ల బాధపడుతున్న ఆత్మల విముక్తి మరియు శాంతి కోసం చేసే ప్రత్యేక వేద ఆచారం. ఈ పూజ త్రయంబకేశ్వర్, నాసిక్‌లో మాత్రమే నిర్వహించబడుతుంది.",
                    "ఈ మూడు రోజుల ఆచారంలో, నారాయణ బలి (అసంతృప్త ఆత్మల శాంతి కోసం) మరియు నాగబలి (నాగ దోష నివారణ కోసం) అనే రెండు పద్ధతులు కలివిగా నిర్వహించబడతాయి. ఈ పూజ కుటుంబంలో వంశాభివృద్ధి, సుఖః శాంతులు మరియు శ్రేయస్సును తెస్తుంది."
                ],
                guruLine: "మన గురూజీ ఈ పూజను స్వచ్ఛమైన సంస్కృత మంత్రాలతో, పూర్తి శాస్త్ర నిబద్ధతతో మూడు రోజుల ఆచారంలో చేస్తారు.",
                benefits: [
                    "పితృ దోషం మరియు నాగ దోషాలకు సమర్థవంతమైన నివారణ",
                    "అసంతృప్త ఆత్మలకు శాంతి, మోక్షం ప్రాప్తి",
                    "కుటుంబంలో సంతానాభివృద్ధి మరియు పిల్లల ఆనందం లభించడం",
                    "జీవితంలో ఆనందం, శాంతి మరియు శ్రేయస్సు వస్తాయి"
                ],
                btnLabel: "పూజ బుక్ చేయండి"
            },
            pitraDosh: {
                badge: "🙏 పితృ దోష నివారణ",
                title: "పితృ దోష పూజ",
                paras: [
                    "గతించిన పూర్వీకులకు సరైన అంత్యక్రియలు, శ్రాద్ధం లేదా తర్పణం జరగనప్పుడు, లేదా వారి కోరికలు తీరనప్పుడు, పితృ దోషం ఏర్పడుతుంది. ఇది కుటుంబంలో ఎదురుదెబ్బలకు, సంతాన లేమికి మరియు వివాహ సమస్యలకు దారితీస్తుంది.",
                    "పితృ దోషం వల్ల వ్యాపారంలో నష్టాలు, విద్యా సంబంధిత అడ్డంకులు మరియు జీవితంలో నిరంతర పోరాటాలు ఉంటాయి. త్రయంబకేశ్వర్‌లోని గురూజీల పితృ దోష నివారణ పూజ & త్రిపిండి శ్రాద్ధం దీనికి ఒక అత్యంత సమర్థవంతమైన పరిష్కారం."
                ],
                guruLine: "గురూజీ పితృ దోష పూజ, త్రిపిండి శ్రాద్ధం మరియు నారాయణ బలి ద్వారా పూర్వీకుల ఆత్మలకు శాంతి చేకూరుస్తారు.",
                benefits: [
                    "పూర్వీకుల ఆత్మలకు శాంతి మరియు మోక్ష ప్రాప్తి",
                    "కుటుంబంలో ఉన్న అడ్డంకులు సమసిపోతాయి",
                    "సంతాన ప్రాప్తి, వివాహ జీవితం మరియు వ్యాపారంలో శుభ ఫలితాలు",
                    "పితృ దేవతల ఆశీర్వాదంతో జీవితంలో పురోగతి మరియు విజయం"
                ],
                btnLabel: "పూజ బుక్ చేయండి"
            },
            tripindiShradh: {
                badge: "🙏 పితృ శాంతి ఆచారం",
                title: "త్రిపిండి శ్రాద్ధ పూజ",
                paras: [
                    "త్రిపిండి శ్రాద్ధం అనేది పితృ దోషాన్ని నివారించడానికి మరియు పూర్వీకుల ఆత్మల శాంతి కోసం ఉద్దేశించిన ఒక ప్రత్యేక పవిత్ర వేద ఆచారం. ఒక కుటుంబం యొక్క పూర్వీకులు సరైన శ్రాద్ధం, తర్పణం లేదా అంత్యక్రియలను అందుకోనప్పుడు, వారి ఆత్మల అశాంతి జీవితంలో అనేక రకాల అడ్డంకులకు కారణమవుతుంది.",
                    "త్రయంబకేశ్వర్‌లోని గోదావరి ఒడ్డున చేసే త్రిపిండి శ్రాద్ధం అత్యంత ప్రభావవంతమైనదిగా పరిగణించబడుతుంది. ఈ ఆచారం ద్వారా, పితృ దోషం నశిస్తుంది మరియు పూర్వీకుల ఆత్మలకు శాంతి మరియు తృప్తి లభిస్తుంది."
                ],
                guruLine: "పితృ దోష నివారణకు మరియు పూర్వీకుల ఆత్మలకు సద్గతి మరియు శాంతి కలగడానికి గురూజీలు త్రిపిండి శ్రాద్ధ పూజను వేద మంత్రాలతో పరిపూర్ణంగా నిర్వహిస్తారు.",
                benefits: [
                    "పితృ దోషం నుండి విముక్తి కలుగుతుంది",
                    "పూర్వీకుల ఆత్మలకు శాంతి మరియు తృప్తి లభిస్తుంది",
                    "కుటుంబానికి వస్తున్న అడ్డంకులు మరియు ఇబ్బందులు తొలగిపోతాయి",
                    "సంతానోత్పత్తి, వైవాహిక జీవితం మరియు ఆర్థిక పురోగతికి మార్గాలు తెరుచుకుంటాయి"
                ],
                btnLabel: "పూజ బుక్ చేయండి"
            }
        }
    },
    kn: {
        sectionBadge: "🔱 ನಮ್ಮ ಪ್ರಮುಖ ಪೂಜಾ ಸೇವೆಗಳು",
        sectionH2Part1: "ತ್ರಯಂಬಕೇಶ್ವರದಲ್ಲಿ ",
        sectionH2Highlight: "ವೈದಿಕ ಆಚರಣೆಗಳು",
        sectionDesc: "ಅನುಭವಿ ಪಂಡಿತ ಜಿ ಅವರಿಂದ ಶಾಸ್ತ್ರ ಸಮ್ಮತ ವಿಧಾನಗಳೊಂದಿಗೆ ನಡೆಸಲಾಗುವ ಪ್ರಮುಖ ಪೂಜೆಗಳು — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 ಗ್ರಹ ದೋಷ ನಿವಾರಣೆ",
                title: "ಕಾಳಸರ್ಪ ದೋಷ ಪೂಜೆ",
                paras: [
                    "ಜಾತಕದಲ್ಲಿ ಎಲ್ಲಾ ಗ್ರಹಗಳು ರಾಹು ಮತ್ತು ಕೇತುಗಳ ಮಧ್ಯೆ ಬಂದಾಗ ಕಾಳಸರ್ಪ ದೋಷ ಉಂಟಾಗುತ್ತದೆ. ಈ ದೋಷವು ವ್ಯಕ್ತಿಯ ಜೀವನದಲ್ಲಿ ಅನೇಕ ಅಡೆತಡೆಗಳು, ಆರ್ಥಿಕ ಸಮಸ್ಯೆಗಳು, ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಮಾನಸಿಕ ಒತ್ತಡವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
                    "ಈ ದೋಷವು ವೃತ್ತಿ, ವಿವಾಹ, ಸಂತಾನ ಸುಖ ಮತ್ತು ಒಟ್ಟಾರೆ ಜೀವನದ ಪ್ರಗತಿಯ ಮೇಲೆ ಆಳವಾದ ಋಣಾತ್ಮಕ ಪರಿಣಾಮವನ್ನು ಬೀರುತ್ತದೆ. ತ್ರಯಂಬಕೇಶ್ವರ, ನಾಸಿಕ್ ಈ ದೋಷ ಪರಿಹಾರಕ್ಕಾಗಿ ಅತ್ಯಂತ ಶ್ರೇಷ್ಠ ತೀರ್ಥಕ್ಷೇತ್ರವೆಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ."
                ],
                guruLine: "ನಮ್ಮ ಗುರೂಜಿ ವೇದಗಳು ಮತ್ತು ಶಾಸ್ತ್ರಗಳ ಪ್ರಕಾರ ಸಂಪೂರ್ಣ ವಿಧಿ-ವಿಧಾನಗಳೊಂದಿಗೆ ಕಾಳಸರ್ಪ ದೋಷ ಪೂಜೆಯನ್ನು ನೆರವೇರಿಸುತ್ತಾರೆ.",
                benefits: [
                    "ಜೀವನದ ಪ್ರಮುಖ ಅಡೆತಡೆಗಳನ್ನು ನಿವಾರಿಸಲಾಗುತ್ತದೆ",
                    "ಮಾನಸಿಕ ಶಾಂತಿ ಮತ್ತು ಧನಾತ್ಮಕ ಶಕ್ತಿ ಲಭ್ಯವಾಗುತ್ತದೆ",
                    "ರಾಹು-ಕೇತುಗಳ ದುಷ್ಪರಿಣಾಮಗಳಿಂದ ಮುಕ್ತಿ ಸಿಗುತ್ತದೆ",
                    "ವೃತ್ತಿ, ವಿವಾಹ ಮತ್ತು ಸಂತಾನ ಸುಖದಲ್ಲಿ ವೃದ್ಧಿಯಾಗುತ್ತದೆ"
                ],
                btnLabel: "ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ"
            },
            narayanNagbali: {
                badge: "🪔 ಪಿತೃ ಶಾಂತಿ",
                title: "ನಾರಾಯಣ ನಾಗಬಲಿ ಪೂಜೆ",
                paras: [
                    "ನಾರಾಯಣ ನಾಗಬಲಿ ಪೂಜೆ ಪಿತೃ ದೋಷ, ನಾಗ ದೋಷ ಮತ್ತು ಅಕಾಲಿಕ ಮರಣದಿಂದ ಬಳಲುತ್ತಿರುವ ಆತ್ಮಗಳ ವಿಮೋಚನೆ ಮತ್ತು ಶಾಂತಿಗಾಗಿ ಮಾಡುವ ವಿಶೇಷ ವೈದಿಕ ಆಚರಣೆಯಾಗಿದೆ. ಈ ಪೂಜೆಯನ್ನು ಕೇವಲ ತ್ರಯಂಬಕೇಶ್ವರ, ನಾಸಿಕ್‌ನಲ್ಲಿ ಮಾತ್ರ ಮಾಡಲಾಗುತ್ತದೆ.",
                    "ಈ ಮೂರು-ದಿನಗಳ ಆಚರಣೆಯಲ್ಲಿ ನಾರಾಯಣ ಬಲಿ (ಅತೃಪ್ತ ಆತ್ಮಗಳ ಶಾಂತಿ) ಮತ್ತು ನಾಗಬಲಿ (ನಾಗ ದೋಷ ನಿವಾರಣೆ) ಎರಡೂ ವಿಧಿಗಳನ್ನು ಒಟ್ಟಿಗೆ ನಡೆಸಲಾಗುತ್ತದೆ. ಈ ಪೂಜೆಯು ಕುಟುಂಬದಲ್ಲಿ ವಂಶಾಭಿವೃದ್ಧಿ, ಸುಖ-ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ತರುತ್ತದೆ."
                ],
                guruLine: "ನಮ್ಮ ಗುರೂಜಿ ಈ ಪೂಜೆಯನ್ನು ಮೂರು-ದಿನಗಳ ವಿಧಿಯ ಮೂಲಕ ಶುದ್ಧ ಸಂಸ್ಕೃತ ಮಂತ್ರಗಳು ಮತ್ತು ಪೂರ್ಣ ಶಾಸ್ತ್ರ-ಸಮ್ಮತ ವಿಧಾನಗಳಿಂದ ನಡೆಸಿಕೊಡುತ್ತಾರೆ.",
                benefits: [
                    "ಪಿತೃ ದೋಷ ಮತ್ತು ನಾಗ ದೋಷದ ಪರಿಣಾಮಕಾರಿ ನಿವಾರಣೆ",
                    "ಅತೃಪ್ತ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿ ಮತ್ತು ಮೋಕ್ಷ ಪ್ರಾಪ್ತಿ",
                    "ಕುಟುಂಬದಲ್ಲಿ ವಂಶ ವೃದ್ಧಿ ಮತ್ತು ಸಂತಾನ ಸುಖದ ಪ್ರಾಪ್ತಿ",
                    "ಜೀವನದಲ್ಲಿ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯ ಆಗಮನವಾಗುತ್ತದೆ"
                ],
                btnLabel: "ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ"
            },
            pitraDosh: {
                badge: "🙏 ಪೂರ್ವಜರ ಶಾಂತಿ",
                title: "ಪಿತೃ ದೋಷ ಪೂಜೆ",
                paras: [
                    "ಪೂರ್ವಜರಿಗೆ ಸರಿಯಾದ ಶ್ರಾದ್ಧ, ತರ್ಪಣ ಅಥವಾ ಅಂತ್ಯಕ್ರಿಯೆಗಳು ಸಿಗದಿದ್ದಾಗ, ಅಥವಾ ಅವರ ಅತೃಪ್ತ ಇಚ್ಛೆಗಳು ಉಳಿದುಕೊಂಡಾಗ, ಪಿತೃ ದೋಷ ಉಂಟಾಗುತ್ತದೆ. ಇದರಿಂದ ಕುಟುಂಬದಲ್ಲಿ ತೊಂದರೆಗಳು, ಸಂತಾನ ದೋಷಗಳು ಮತ್ತು ವಿವಾಹ ಸಂಬಂಧಿತ ಅಡೆತಡೆಗಳು ಉಂಟಾಗುತ್ತವೆ.",
                    "ಪಿತೃ ದೋಷದಿಂದಾಗಿ ವ್ಯಾಪಾರದಲ್ಲಿ ನಷ್ಟಗಳು, ಶಿಕ್ಷಣದಲ್ಲಿ ಅಡೆತಡೆಗಳು ಮತ್ತು ಜೀವನದಲ್ಲಿ ನಿರಂತರ ಹೋರಾಟಗಳು ಮುಂದುವರೆಯುತ್ತವೆ. ತ್ರಯಂಬಕೇಶ್ವರದಲ್ಲಿ ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ ಮತ್ತು ಪಿತೃ ದೋಷ ನಿವಾರಣ ಪೂಜೆ ಬಹಳ ಪರಿಣಾಮಕಾರಿಯಾದ ಪರಿಹಾರವಾಗಿದೆ."
                ],
                guruLine: "ಗುರೂಜಿಗಳು ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ, ನಾರಾಯಣ ಬಲಿ ಮತ್ತು ಪಿತೃ ದೋಷ ಪೂಜೆಯ ಮೂಲಕ ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿ ನೀಡುತ್ತಾರೆ.",
                benefits: [
                    "ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿ ಮತ್ತು ಮೋಕ್ಷ ಪ್ರಾಪ್ತಿಯಾಗುತ್ತದೆ",
                    "ಕುಟುಂಬದಲ್ಲಿರುವ ಅಡೆತಡೆಗಳು ನಿವಾರಣೆಯಾಗುತ್ತವೆ",
                    "ಸಂತಾನ ಪ್ರಾಪ್ತಿ, ವೈವಾಹಿಕ ಜೀವನ ಹಾಗೂ ವ್ಯಾಪಾರದಲ್ಲಿ ಉತ್ತಮ ಫಲ ನೀಡುತ್ತದೆ",
                    "ಪಿತೃ-ದೇವರ ಆಶೀರ್ವಾದದಿಂದ ಜೀವನದಲ್ಲಿ ಪ್ರಗತಿ ಮತ್ತು ಯಶಸ್ಸು ದೊರೆಯುತ್ತದೆ"
                ],
                btnLabel: "ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ"
            },
            tripindiShradh: {
                badge: "🙏 ಪಿತೃ ಶಾಂತಿ ವಿಧಿ",
                title: "ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ ಪೂಜೆ",
                paras: [
                    "ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧವು ಪಿತೃ ದೋಷವನ್ನು ನಿವಾರಿಸಲು ಮತ್ತು ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿಯನ್ನು ತರಲು ಉದ್ದೇಶಿಸಿರುವ ವಿಶೇಷ ಪವಿತ್ರ ವೈದಿಕ ಆಚರಣೆಯಾಗಿದೆ. ಕುಟುಂಬದ ಪೂರ್ವಜರಿಗೆ ಸರಿಯಾದ ಶ್ರಾದ್ಧ, ತರ್ಪಣ ಅಥವಾ ಅಂತ್ಯಕ್ರಿಯೆಗಳು ಸಿಗದಿದ್ದಾಗ, ಅವರ ಆತ್ಮಗಳ ಅಶಾಂತಿಯು ಜೀವನದಲ್ಲಿ ಅನೇಕ ರೀತಿಯ ಕಷ್ಟ-ನಷ್ಟಗಳಿಗೆ ಕಾರಣವಾಗಬಹುದು.",
                    "ತ್ರಯಂಬಕೇಶ್ವರದಲ್ಲಿ ಗೋದಾವರಿ ತಟದಲ್ಲಿ ಆಚರಿಸಲಾಗುವ ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧವು ಅತ್ಯಂತ ಪರಿಣಾಮಕಾರಿ ಎಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ. ಈ ಆಚರಣೆಯ ಮೂಲಕ, ಪಿತೃ ದೋಷವು ದುರ್ಬಲಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿ ಹಾಗೂ ತೃಪ್ತಿ ಲಭಿಸುತ್ತದೆ."
                ],
                guruLine: "ಪಿತೃ ದೋಷವನ್ನು ತೊಲಗಿಸಲು ಮತ್ತು ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿಯನ್ನು ತರಲು ಗುರೂಜಿಗಳು ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ ಪೂಜೆಯನ್ನು ವೇದ ಮಂತ್ರಗಳೊಂದಿಗೆ ಪೂರ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ನಡೆಸುತ್ತಾರೆ.",
                benefits: [
                    "ಪಿತೃ ದೋಷದಿಂದ ಮುಕ್ತಿ ಸಿಗುತ್ತದೆ",
                    "ಪೂರ್ವಜರ ಆತ್ಮಗಳಿಗೆ ಶಾಂತಿ ಮತ್ತು ತೃಪ್ತಿ ಲಭಿಸುತ್ತದೆ",
                    "ಕುಟುಂಬವನ್ನು ಕಾಡುತ್ತಿರುವ ಅಡೆತಡೆಗಳು ಮತ್ತು ಸಂಕಷ್ಟಗಳು ನಿವಾರಣೆಯಾಗುತ್ತವೆ",
                    "ಸಂತಾನೋತ್ಪತ್ತಿ, ವೈವಾಹಿಕ ಜೀವನ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಗತಿಗೆ ದಾರಿ ತೆರೆಯುತ್ತದೆ"
                ],
                btnLabel: "ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ"
            }
        }
    },
    bn: {
        sectionBadge: "🔱 আমাদের প্রধান পূজা পরিষেবা",
        sectionH2Part1: "ত্র্যম্বকেশ্বরে ",
        sectionH2Highlight: "বৈদিক আচার-অনুষ্ঠান",
        sectionDesc: "অভিজ্ঞ পণ্ডিত জী কর্তৃক শাস্ত্র অনুমোদিত নিয়মে সম্পন্ন হওয়া প্রধান পূজাসমূহ — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 গ্রহ দোষ নিবারণ",
                title: "কাল সর্প দোষ পূজা",
                paras: [
                    "জন্মকুণ্ডলীতে সমস্ত গ্রহ রাহু ও কেতুর মধ্যে এলে কাল সর্প দোষ তৈরি হয়। এই দোষের কারণে মানুষের জীবনে অনেক বাধাবিঘ্ন, আর্থিক সমস্যা, স্বাস্থ্য সংক্রান্ত সমস্যা এবং মানসিক চাপের সৃষ্টি হয়।",
                    "এই দোষ কেরিয়ার, বিবাহ, সন্তান সুখ এবং সামগ্রিক জীবনের প্রগতির ওপর গভীর নেতিবাচক প্রভাব ফেলে। এই দোষ নিবারণের জন্য ত্র্যম্বকেশ্বর, নাশিককে সর্বশ্রেষ্ঠ তীর্থস্থান বলে মনে করা হয়।"
                ],
                guruLine: "আমাদের গুরুজী বেদ ও শাস্ত্র অনুসারে সম্পূর্ণ নিয়ম-বিধির সঙ্গে কাল সর্প দোষ পূজা সম্পন্ন করেন।",
                benefits: [
                    "জীবনের প্রধান বাধাবিঘ্ন দূর হয়",
                    "মানসিক শান্তি ও ইতিবাচক শক্তি লাভ হয়",
                    "রাহু-কেতুর ক্ষতিকারক প্রভাব থেকে মুক্তি মেলে",
                    "কেরিয়ার, বিবাহ এবং সন্তান সুখে বৃদ্ধি ঘটে"
                ],
                btnLabel: "পূজা বুক করুন"
            },
            narayanNagbali: {
                badge: "🪔 পিতৃ শান্তি",
                title: "নারায়ণ নাগবলি পূজা",
                paras: [
                    "নারায়ণ নাগবলি পূজা একটি বিশেষ বৈদিক অনুষ্ঠান যা পিতৃ দোষ, নাগ দোষ এবং অকাল মৃত্যুতে ভোগা আত্মাদের মুক্তি ও শান্তির জন্য করা হয়। এই পূজা শুধুমাত্র ত্র্যম্বকেশ্বর, নাশিকে করা হয়।",
                    "এই তিন-দিনের অনুষ্ঠানে নারায়ণ বলি (অতৃপ্ত আত্মার শান্তি) এবং নাগবলি (নাগ দোষ নিবারণ) উভয় পদ্ধতি একসাথে সম্পন্ন হয়। এই পূজা পরিবারে বংশবৃদ্ধি, সুখ-শান্তি এবং সমৃদ্ধি বয়ে আনে।"
                ],
                guruLine: "আমাদের গুরুজী এই পূজাকে তিন দিনের নিয়মে, শুদ্ধ সংস্কৃত মন্ত্র ও সম্পূর্ণ শাস্ত্রসম্মত উপায়ে করান।",
                benefits: [
                    "পিতৃ দোষ এবং নাগ দোষের প্রভাবশালী নিবারণ",
                    "অতৃপ্ত আত্মাদের শান্তি ও মোক্ষ লাভ",
                    "পরিবারে বংশবৃদ্ধি এবং সন্তান সুখ লাভ",
                    "জীবনে সুখ, শান্তি এবং সমৃদ্ধি আসে"
                ],
                btnLabel: "পূজা বুক করুন"
            },
            pitraDosh: {
                badge: "🙏 পূর্বপুরুষের শান্তি",
                title: "পিতৃ দোষ পূজা",
                paras: [
                    "পিতৃ দোষ উৎপন্ন হয় যখন পূর্বপুরুষদের সঠিক অন্তেষ্টিক্রিয়া, শ্রাদ্ধ বা তর্পণ হয় না, বা তাঁদের কোন বাসনা অতৃপ্ত থেকে যায়। এটি পরিবারে সমস্যা, সন্তানহীনতায় ও বিবাহে বাধা সৃষ্টি করে।",
                    "পিতৃ দোষের দরুণ ব্যবসায়ে ক্ষতি, শিক্ষায় অবনতি এবং জীবনে প্রতিনিয়ত সংগ্রাম চলতে থাকে। ত্র্যম্বকেশ্বরে পিতৃ দোষ নিবারণ পূজা ও ত্রিপিন্ডি শ্রাদ্ধ এই দোষের একটি অসাধারণ সমাধান।"
                ],
                guruLine: "গুরুজী পিতৃ দোষ পূজা, ত্রিপিন্ডি শ্রাদ্ধ ও নারায়ণ বলির মাধ্যমে পূর্বপুরুষদের আত্মাকে সন্তুষ্ট ও শান্ত করেন।",
                benefits: [
                    "পূর্বপুরুষদের আত্মার পরম শান্তি ও মোক্ষলাভ ঘটে",
                    "পরিবারের যাবতীয় বাধাবিঘ্ন, সমস্যা ও ঝামেলা দূরীভূত হয়",
                    "প্রজ্বলিত হয় পারিবারিক ও বৈবাহিক জীবন, ও ব্যবসাতে মঙ্গল শুরু হয়",
                    "পিতৃ দেবতাদের আশীর্বাদে জীবনে সফলতার দ্বার উন্মুচিত হয়"
                ],
                btnLabel: "পূজা বুক করুন"
            },
            tripindiShradh: {
                badge: "🙏 পিতৃ শান্তি আচার",
                title: "ত্রিপিন্ডি শ্রাদ্ধ পূজা",
                paras: [
                    "ত্রিপিন্ডি শ্রাদ্ধ হলো পিতৃ দোষ নিবারণ এবং পূর্বপুরুষদের আত্মার শান্তিদানের জন্য পালিত একটি বিশেষ পবিত্র বৈদিক আচার। যখন কোনও পরিবারের পূর্বপুরুষরা যথাযথ শ্রাদ্ধ, তর্পণ বা অন্ত্যেষ্টিক্রিয়া পান না, তখন তাঁদের আত্মার অস্থিরতা জীবনে নানা বাধা-বিপত্তির কারণ হয়ে দাঁড়ায়।",
                    "ত্র্যম্বকেশ্বরে গোদাবরীর পবিত্র তীরে হওয়া ত্রিপিন্ডি শ্রাদ্ধ অসামান্য ফলপ্রসূ হিসেবে গণ্য হয়। এই আচারের মাধ্যমেই পিতৃ দোষ স্তিমিত হয় এবং পূর্বপুরুষদের আত্মা প্রশান্তি ও পরম তৃপ্তি লাভ করে।"
                ],
                guruLine: "পিতৃ দোষ হ্রাস ও পূর্বপুরুষদের আত্মার শান্তি কামনায় গুরুজী ত্রিপিন্ডি শ্রাদ্ধ পূজাকে বৈদিক মন্ত্রের সাথে যথাযথরূপে সম্পন্ন করেন।",
                benefits: [
                    "পিতৃ দোষের হাত থেকে মুক্তি আসে",
                    "পূর্বপুরুষদের আত্মাগণ শান্তি ও তৃপ্তিতে বিরাজ করেন",
                    "পরিবারকে আবদ্ধ করে রাখা সমস্ত বাঁধা ও অসুবিধা দূরীভূত হয়",
                    "সন্তানসুখ, সুন্দর দাম্পত্য জীবন ও আর্থিক স্থিতির পথ সুগম হয়"
                ],
                btnLabel: "পূজা বুক করুন"
            }
        }
    },
    pa: {
        sectionBadge: "🔱 ਸਾਡੀਆਂ ਪ੍ਰਮੁੱਖ ਪੂਜਾ ਸੇਵਾਵਾਂ",
        sectionH2Part1: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਵਿੱਚ ",
        sectionH2Highlight: "ਵੈਦਿਕ ਅਨੁਸ਼ਠਾਨ",
        sectionDesc: "ਤਜਰਬੇਕਾਰ ਪੰਡਿਤ ਜੀ ਦੁਆਰਾ ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਵਿਧੀ ਨਾਲ ਸੰਪੰਨ ਕਰਵਾਈਆਂ ਜਾਣ ਵਾਲੀਆਂ ਪ੍ਰਮੁੱਖ ਪੂਜਾਵਾਂ — Kalsarp Dosh Puja, Narayan Nagbali & Pitra Dosh Puja at Trimbakeshwar, Nashik.",
        pujas: {
            kalsarp: {
                badge: "🐍 ਗ੍ਰਹਿ ਦੋਸ਼ ਨਿਵਾਰਣ",
                title: "ਕਾਲ ਸਰਪ ਦੋਸ਼ ਪੂਜਾ",
                paras: [
                    "ਕਾਲ ਸਰਪ ਦੋਸ਼ ਉਦੋਂ ਬਣਦਾ ਹੈ ਜਦੋਂ ਕੁੰਡਲੀ ਵਿੱਚ ਸਾਰੇ ਗ੍ਰਹਿ ਰਾਹੂ ਅਤੇ ਕੇਤੂ ਦੇ ਵਿਚਕਾਰ ਆ ਜਾਂਦੇ ਹਨ। ਇਸ ਦੋਸ਼ ਦੇ ਕਾਰਨ ਵਿਅਕਤੀ ਦੇ ਜੀਵਨ ਵਿੱਚ ਕਈ ਰੁਕਾਵਟਾਂ, ਆਰਥਿਕ ਸਮੱਸਿਆਵਾਂ, ਸਿਹਤ ਸੰਬੰਧੀ ਪਰੇਸ਼ਾਨੀਆਂ ਅਤੇ ਮਾਨਸਿਕ ਤਣਾਅ ਪੈਦਾ ਹੁੰਦਾ ਹੈ।",
                    "ਇਹ ਦੋਸ਼ ਕਰੀਅਰ, ਵਿਆਹ, ਸੰਤਾਨ ਸੁਖ ਅਤੇ ਸਮੁੱਚੇ ਜੀਵਨ ਦੀ ਤਰੱਕੀ 'ਤੇ ਡੂੰਘਾ ਨਕਾਰਾਤਮਕ ਪ੍ਰਭਾਵ ਪਾਉਂਦਾ ਹੈ। ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ, ਨਾਸਿਕ ਨੂੰ ਇਸ ਦੋਸ਼ ਦੇ ਨਿਵਾਰਣ ਲਈ ਸਰਵਉੱਤਮ ਤੀਰਥ ਸਥਾਨ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"
                ],
                guruLine: "ਸਾਡੇ ਗੁਰੂ ਜੀ ਵੇਦਾਂ ਅਤੇ ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਪੂਰੀ ਵਿਧੀ-ਵਿਧਾਨ ਨਾਲ ਕਾਲ ਸਰਪ ਦੋਸ਼ ਪੂਜਾ ਸੰਪੰਨ ਕਰਵਾਉਂਦੇ ਹਨ।",
                benefits: [
                    "ਜੀਵਨ ਦੀਆਂ ਪ੍ਰਮੁੱਖ ਰੁਕਾਵਟਾਂ ਦੂਰ ਹੁੰਦੀਆਂ ਹਨ",
                    "ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਸਕਾਰਾਤਮਕ ਊਰਜਾ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ",
                    "ਰਾਹੂ-ਕੇਤੂ ਦੇ ਬੁਰੇ ਪ੍ਰਭਾਵਾਂ ਤੋਂ ਮੁਕਤੀ ਮਿਲਦੀ ਹੈ",
                    "ਕਰੀਅਰ, ਵਿਆਹ ਅਤੇ ਸੰਤਾਨ ਸੁਖ ਵਿੱਚ ਵਾਧਾ ਹੁੰਦਾ ਹੈ"
                ],
                btnLabel: "ਪੂਜਾ ਬੁੱਕ ਕਰੋ"
            },
            narayanNagbali: {
                badge: "🪔 ਪਿਤ੍ਰ ਸ਼ਾਂਤੀ",
                title: "ਨਾਰਾਇਣ ਨਾਗਬਲੀ ਪੂਜਾ",
                paras: [
                    "ਨਾਰਾਇਣ ਨਾਗਬਲੀ ਪੂਜਾ ਇੱਕ ਵਿਸ਼ੇਸ਼ ਵੈਦਿਕ ਅਨੁਸ਼ਠਾਨ ਹੈ ਜੋ ਪਿਤ੍ਰ ਦੋਸ਼, ਨਾਗ ਦੋਸ਼ ਅਤੇ ਅਕਾਲ ਮੌਤ ਤੋਂ ਪੀੜਤ ਆਤਮਾਵਾਂ ਦੀ ਮੁਕਤੀ ਅਤੇ ਸ਼ਾਂਤੀ ਲਈ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਪੂਜਾ ਸਿਰਫ ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ, ਨਾਸਿਕ ਵਿੱਚ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।",
                    "ਇਸ ਤਿੰਨ ਦਿਨਾਂ ਅਨੁਸ਼ਠਾਨ ਵਿੱਚ ਨਾਰਾਇਣ ਬਲੀ (ਅਤ੍ਰਿਪਤ ਆਤਮਾਵਾਂ ਦੀ ਸ਼ਾਂਤੀ) ਅਤੇ ਨਾਗਬਲੀ (ਨਾਗ ਦੋਸ਼ ਨਿਵਾਰਣ) ਦੋਵੇਂ ਵਿਧੀਆਂ ਇਕੱਠੀਆਂ ਸੰਪੰਨ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇਹ ਪੂਜਾ ਪਰਿਵਾਰ ਵਿੱਚ ਵੰਸ਼ ਵਾਧਾ, ਸੁਖ-ਸ਼ਾਂਤੀ ਅਤੇ ਖੁਸ਼ਹਾਲੀ ਲਿਆਉਂਦੀ ਹੈ।"
                ],
                guruLine: "ਸਾਡੇ ਗੁਰੂ ਜੀ ਇਸ ਪੂਜਾ ਨੂੰ ਤਿੰਨ ਦਿਨਾਂ ਵਿਧੀ ਨਾਲ ਸ਼ੁੱਧ ਸੰਸਕ੍ਰਿਤ ਮੰਤਰਾਂ ਅਤੇ ਪੂਰੇ ਸ਼ਾਸਤਰਾਂ ਦੇ ਅਨੁਸਾਰ ਕਰਵਾਉਂਦੇ ਹਨ।",
                benefits: [
                    "ਪਿਤ੍ਰ ਦੋਸ਼ ਅਤੇ ਨਾਗ ਦੋਸ਼ ਦਾ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਨਿਵਾਰਣ",
                    "ਅਤ੍ਰਿਪਤ ਆਤਮਾਵਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਅਤੇ ਮੁਕਤੀ ਦੀ ਪ੍ਰਾਪਤੀ",
                    "ਪਰਿਵਾਰ ਵਿੱਚ ਵੰਸ਼ ਵਾਧਾ ਅਤੇ ਸੰਤਾਨ ਸੁਖ ਦੀ ਪ੍ਰਾਪਤੀ",
                    "ਜੀਵਨ ਵਿੱਚ ਸੁਖ, ਸ਼ਾਂਤੀ ਅਤੇ ਖੁਸ਼ਹਾਲੀ ਦਾ ਆਗਮਨ ਹੁੰਦਾ ਹੈ"
                ],
                btnLabel: "ਪੂਜਾ ਬੁੱਕ ਕਰੋ"
            },
            pitraDosh: {
                badge: "🙏 ਪੂਰਵਜਾਂ ਦੀ ਸ਼ਾਂਤੀ",
                title: "ਪਿਤ੍ਰ ਦੋਸ਼ ਪੂਜਾ",
                paras: [
                    "ਪਿਤ੍ਰ ਦੋਸ਼ ਉਦੋਂ ਪੈਦਾ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਪੂਰਵਜਾਂ ਨੂੰ ਸਹੀ ਅੰਤਿਮ ਸੰਸਕਾਰ, ਸ਼ਰਾਧ ਜਾਂ ਤਰਪਨ ਨਹੀਂ ਮਿਲਦਾ, ਜਾਂ ਜਦੋਂ ਉਨ੍ਹਾਂ ਦੀਆਂ ਅਧੂਰੀਆਂ ਇੱਛਾਵਾਂ ਰਹਿ ਜਾਂਦੀਆਂ ਹਨ। ਇਸ ਦੇ ਪ੍ਰਭਾਵ ਨਾਲ ਪਰਿਵਾਰ ਵਿੱਚ ਰੁਕਾਵਟਾਂ, ਬੱਚੇ ਦੇ ਜਨਮ ਵਿੱਚ ਸਮੱਸਿਆਵਾਂ ਅਤੇ ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਮੁਸ਼ਕਲਾਂ ਆਉਂਦੀਆਂ ਹਨ।",
                    "ਪਿਤ੍ਰ ਦੋਸ਼ ਕਾਰਨ ਕਾਰੋਬਾਰ ਵਿੱਚ ਨੁਕਸਾਨ, ਸਿੱਖਿਆ ਵਿੱਚ ਰੁਕਾਵਟਾਂ ਅਤੇ ਜੀਵਨ ਵਿੱਚ ਲਗਾਤਾਰ ਸੰਘਰਸ਼ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ। ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਵਿੱਚ ਪਿਤ੍ਰ ਦੋਸ਼ ਨਿਵਾਰਣ ਪੂਜਾ ਅਤੇ ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਤੋਂ ਇਸ ਦੋਸ਼ ਦਾ ਬਹੁਤ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਹੱਲ ਨਿਕਲਦਾ ਹੈ।"
                ],
                guruLine: "ਗੁਰੂ ਜੀ ਪਿਤ੍ਰ ਦੋਸ਼ ਪੂਜਾ, ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਅਤੇ ਨਾਰਾਇਣ ਬਲੀ ਦੇ ਮਾਧਿਅਮ ਰਾਹੀਂ ਪੂਰਵਜਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਨ।",
                benefits: [
                    "ਪੂਰਵਜਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਅਤੇ ਮੁਕਤੀ ਦੀ ਪ੍ਰਾਪਤੀ",
                    "ਪਰਿਵਾਰ ਵਿੱਚ ਚੱਲ ਰਹੀਆਂ ਮੁਸ਼ਕਲਾਂ ਦਾ ਨਿਵਾਰਣ ਹੁੰਦਾ ਹੈ",
                    "ਸੰਤਾਨ ਸੁਖ, ਵਿਆਹੁਤਾ ਜੀਵਨ ਅਤੇ ਕਾਰੋਬਾਰ ਵਿੱਚ ਸ਼ੁਭ ਫਲ ਮਿਲਦਾ ਹੈ",
                    "ਪਿਤ੍ਰ ਦੇਵਤਿਆਂ ਦੇ ਆਸ਼ੀਰਵਾਦ ਨਾਲ ਜੀਵਨ ਵਿੱਚ ਤਰੱਕੀ ਅਤੇ ਸਫਲਤਾ ਮਿਲਦੀ ਹੈ"
                ],
                btnLabel: "ਪੂਜਾ ਬੁੱਕ ਕਰੋ"
            },
            tripindiShradh: {
                badge: "🙏 ਪਿਤ੍ਰ ਸ਼ਾਂਤੀ ਅਨੁਸ਼ਠਾਨ",
                title: "ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਪੂਜਾ",
                paras: [
                    "ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਇੱਕ ਵਿਸ਼ੇਸ਼ ਵੈਦਿਕ ਅਨੁਸ਼ਠਾਨ ਹੈ ਜੋ ਪਿਤ੍ਰ ਦੋਸ਼ ਦੇ ਨਿਵਾਰਣ ਅਤੇ ਪੂਰਵਜਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਦੀ ਸ਼ਾਂਤੀ ਦੇ ਉਦੇਸ਼ ਨਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਜਦੋਂ ਕਿਸੇ ਪਰਿਵਾਰ ਦੇ ਪੂਰਵਜਾਂ ਨੂੰ ਸਹੀ ਸ਼ਰਾਧ, ਤਰਪਨ ਜਾਂ ਅੰਤਿਮ ਸੰਸਕਾਰ ਨਹੀਂ ਮਿਲਦਾ, ਤਾਂ ਉਹਨਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਦੀ ਅਸ਼ਾਂਤੀ ਜੀਵਨ ਵਿੱਚ ਕਈ ਪ੍ਰਕਾਰ ਦੀਆਂ ਰੁਕਾਵਟਾਂ ਪੈਦਾ ਕਰ ਸਕਦੀ ਹੈ।",
                    "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਵਿੱਚ ਗੋਦਾਵਰੀ ਦੇ ਕੰਢੇ ਤੇ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਬੇਹੱਦ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਅਨੁਸ਼ਠਾਨ ਦੇ ਰਾਹੀਂ, ਪਿਤ੍ਰ ਦੋਸ਼ ਦਾ ਨਾਸ਼ ਹੁੰਦਾ ਹੈ ਅਤੇ ਪੂਰਵਜਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਅਤੇ ਸੰਤੁਸ਼ਟੀ ਮਿਲਦੀ ਹੈ।"
                ],
                guruLine: "ਵੈਦਿਕ ਮੰਤਰਾਂ ਦੇ ਨਾਲ, ਪਿਤ੍ਰ ਦੋਸ਼ ਨੂੰ ਸਮਾਪਤ ਕਰਨ ਅਤੇ ਪੂਰਵਜਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਦੇਣ ਦੇ ਅਭਿਪ੍ਰਾਏ ਨਾਲ ਗੁਰੂ ਜੀ ਤ੍ਰਿਪਿੰਡੀ ਸ਼ਰਾਧ ਪੂਜਾ ਦਾ ਪੂਰਾ ਅਨੁਸ਼ਠਾਨ ਕਰਦੇ ਹਨ।",
                benefits: [
                    "ਪਿਤ੍ਰ ਦੋਸ਼ ਤੋਂ ਮੁਕਤੀ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ",
                    "ਪੂਰਵਜਾਂ ਦੀਆਂ ਆਤਮਾਵਾਂ ਨੂੰ ਸ਼ਾਂਤੀ ਅਤੇ ਸੰਤੁਸ਼ਟੀ ਮਿਲਦੀ ਹੈ",
                    "ਪਰਿਵਾਰ ਨੂੰ ਦੁਖ ਦੇਣ ਵਾਲੀਆਂ ਰੁਕਾਵਟਾਂ ਅਤੇ ਪਰੇਸ਼ਾਨੀਆਂ ਖਰਾਬ ਹੋ ਜਾਂਦੀਆਂ ਹਨ",
                    "ਸੰਤਾਨ, ਵਿਆਹੁਤਾ ਜ਼ਿੰਦਗੀ ਅਤੇ ਆਰਥਿਕ ਤਰੱਕੀ ਲਈ ਰਸਤੇ ਖੁਲ੍ਹ ਜਾਂਦੇ ਹਨ"
                ],
                btnLabel: "ਪੂਜਾ ਬੁੱਕ ਕਰੋ"
            }
        }
    }
};
export const ABOUT_HERO_TRANSLATIONS: Record<HeroLangCode, {
    badgeExpYears: string;
    badgeExpText: string;
    badgePandit: string;
    eyebrow: string;
    h1Name: string;
    locationSub: string;
    bullets: string[];
    availabilityHeading: string;
    availabilityLocation: string;
    availabilityHome: string;
    callBtn: string;
    whatsappBtn: string;
}> = {
    hi: {
        badgeExpYears: "15+",
        badgeExpText: "वर्ष अनुभव",
        badgePandit: "वैदिक पंडित",
        eyebrow: "🙏 गुरु जी के बारे में",
        h1Name: "पंडित आयुषाचार्य गुरुजी",
        locationSub: "त्र्यंबकेश्वर ज्योतिर्लिंग · नाशिक, महाराष्ट्र",
        bullets: [
            "त्र्यंबकेश्वर के अनुभवी वैदिक पंडित",
            "काल सर्प दोष, रुद्राभिषेक एवं सभी वैदिक पूजा विशेषज्ञ"
        ],
        availabilityHeading: "🗓 24×7 उपलब्ध — हर दिन",
        availabilityLocation: "📍 त्र्यंबकेश्वर, नाशिक, महाराष्ट्र — 422212",
        availabilityHome: "🏠 घर पर पूजा सेवा भी उपलब्ध",
        callBtn: "कॉल करें",
        whatsappBtn: "व्हाट्सएप परामर्श"
    },
    en: {
        badgeExpYears: "15+",
        badgeExpText: "Years Exp",
        badgePandit: "Vedic Pandit",
        eyebrow: "🙏 About Guru Ji",
        h1Name: "Pandit Ayushacharya Guru Ji",
        locationSub: "Trimbakeshwar Jyotirlinga · Nashik, Maharashtra",
        bullets: [
            "Experienced Vedic Pandit of Trimbakeshwar",
            "Specialist in Kalsarp Dosh, Rudrabhishek & all Vedic Pujas"
        ],
        availabilityHeading: "🗓 Available 24×7 — Every Day",
        availabilityLocation: "📍 Trimbakeshwar, Nashik, Maharashtra — 422212",
        availabilityHome: "🏠 Home Puja Service Also Available",
        callBtn: "Call Now",
        whatsappBtn: "WhatsApp Consult"
    },
    mr: {
        badgeExpYears: "15+",
        badgeExpText: "वर्षे अनुभव",
        badgePandit: "वैदिक पंडित",
        eyebrow: "🙏 गुरुजींबद्दल",
        h1Name: "पंडित आयुषाचार्य गुरुजी",
        locationSub: "त्र्यंबकेश्वर ज्योतिर्लिंग · नाशिक, महाराष्ट्र",
        bullets: [
            "त्र्यंबकेश्वरचे अनुभवी वैदिक पंडित",
            "काल सर्प दोष, रुद्राभिषेक आणि सर्व वैदिक पूजा विशेषज्ञ"
        ],
        availabilityHeading: "🗓 २४×७ उपलब्ध — दररोज",
        availabilityLocation: "📍 त्र्यंबकेश्वर, नाशिक, महाराष्ट्र — 422212",
        availabilityHome: "🏠 घरी पूजा सेवा देखील उपलब्ध",
        callBtn: "कॉल करा",
        whatsappBtn: "व्हॉट्सॲप सल्ला"
    },
    gu: {
        badgeExpYears: "15+",
        badgeExpText: "વર્ષનો અનુભવ",
        badgePandit: "વૈદિક પંડિત",
        eyebrow: "🙏 ગુરુજી વિશે",
        h1Name: "પંડિત આયુષાચાર્ય ગુરુજી",
        locationSub: "ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ · નાસિક, મહારાષ્ટ્ર",
        bullets: [
            "ત્ર્યંબકેશ્વરના અનુભવી વૈદિક પંડિત",
            "કાલ સર્પ દોષ, રુદ્રાભિષેક અને તમામ વૈદિક પૂજાના નિષ્ણાત"
        ],
        availabilityHeading: "🗓 ૨૪×૭ ઉપલબ્ધ — દરરોજ",
        availabilityLocation: "📍 ત્ર્યંબકેશ્વર, નાસિક, મહારાષ્ટ્ર — 422212",
        availabilityHome: "🏠 ઘરે પૂજા સેવા પણ ઉપલબ્ધ છે",
        callBtn: "કૉલ કરો",
        whatsappBtn: "વ્હોટ્સએપ પરામર્શ"
    },
    te: {
        badgeExpYears: "15+",
        badgeExpText: "సంత్సరాల అనుభవం",
        badgePandit: "వేద పండితులు",
        eyebrow: "🙏 గురూజీ గురించి",
        h1Name: "పండిట్ ఆయుషాచార్య గురూజీ",
        locationSub: "త్రయంబకేశ్వర్ జ్యోతిర్లింగం · నాసిక్, మహారాష్ట్ర",
        bullets: [
            "త్రయంబకేశ్వర్‌కు చెందిన అనుభవజ్ఞులైన వేద పండితులు",
            "కాలసర్ప దోషం, రుద్రాభిషేకం మరియు అన్ని వేద పూజలలో నిపుణులు"
        ],
        availabilityHeading: "🗓 24×7 అందుబాటులో ఉన్నారు — ప్రతిరోజూ",
        availabilityLocation: "📍 త్రయంబకేశ్వర్, నాసిక్, మహారాష్ట్ర — 422212",
        availabilityHome: "🏠 ఇంటి వద్ద పూజా సేవ కూడా అందుబాటులో ఉంది",
        callBtn: "కాల్ చేయండి",
        whatsappBtn: "వాట్సాప్ సంప్రదింపు"
    },
    kn: {
        badgeExpYears: "15+",
        badgeExpText: "ವರ್ಷಗಳ ಅನುಭವ",
        badgePandit: "ವೈದಿಕ ಪಂಡಿತರು",
        eyebrow: "🙏 ಗುರೂಜಿ ಬಗ್ಗೆ",
        h1Name: "ಪಂಡಿತ್ ಆಯುಷಾಚಾರ್ಯ ಗುರೂಜಿ",
        locationSub: "ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ · ನಾಸಿಕ್, ಮಹಾರಾಷ್ಟ್ರ",
        bullets: [
            "ತ್ರಯಂಬಕೇಶ್ವರದ ಅನುಭವಿ ವೈದಿಕ ಪಂಡಿತರು",
            "ಕಾಳಸರ್ಪ ದೋಷ, ರುದ್ರಾಭಿಷೇಕ ಮತ್ತು ಎಲ್ಲಾ ವೈದಿಕ ಪೂಜೆಗಳಲ್ಲಿ ತಜ್ಞರು"
        ],
        availabilityHeading: "🗓 24×7 ಲಭ್ಯವಿದೆ — ಪ್ರತಿದಿನ",
        availabilityLocation: "📍 ತ್ರಯಂಬಕೇಶ್ವರ, ನಾಸಿಕ್, ಮಹಾರಾಷ್ಟ್ರ — 422212",
        availabilityHome: "🏠 ಮನೆಯಲ್ಲಿ ಪೂಜಾ ಸೇವೆಯೂ ಲಭ್ಯವಿದೆ",
        callBtn: "ಕರೆ ಮಾಡಿ",
        whatsappBtn: "ವಾಟ್ಸಾಪ್ ಸಮಾಲೋಚನೆ"
    },
    bn: {
        badgeExpYears: "15+",
        badgeExpText: "বছরের অভিজ্ঞতা",
        badgePandit: "বৈদিক পণ্ডিত",
        eyebrow: "🙏 গুরুজী সম্পর্কে",
        h1Name: "পণ্ডিত আয়ুষাচার্য গুরুজী",
        locationSub: "ত্র্যম্বকেশ্বর জ্যোতির্লিঙ্গ · নাশিক, মহারাষ্ট্র",
        bullets: [
            "ত্র্যম্বকেশ্বরের অভিজ্ঞ বৈদিক পণ্ডিত",
            "কাল সর্প দোষ, রুদ্রাভিষেক এবং সমস্ত বৈদিক পূজায় বিশেষজ্ঞ"
        ],
        availabilityHeading: "🗓 24×7 উপলব্ধ — প্রতিদিন",
        availabilityLocation: "📍 ত্র্যম্বকেশ্বর, নাশিক, মহারাষ্ট্র — 422212",
        availabilityHome: "🏠 বাড়িতে পূজা পরিষেবাও উপলব্ধ",
        callBtn: "কল করুন",
        whatsappBtn: "হোয়াটসঅ্যাপ পরামর্শ"
    },
    pa: {
        badgeExpYears: "15+",
        badgeExpText: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ",
        badgePandit: "ਵੈਦਿਕ ਪੰਡਿਤ",
        eyebrow: "🙏 ਗੁਰੂ ਜੀ ਬਾਰੇ",
        h1Name: "ਪੰਡਿਤ ਆਯੁਸ਼ਾਚਾਰੀਆ ਗੁਰੂ ਜੀ",
        locationSub: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਜਯੋਤਿਰਲਿੰਗ · ਨਾਸਿਕ, ਮਹਾਰਾਸ਼ਟਰ",
        bullets: [
            "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਦੇ ਤਜਰਬੇਕਾਰ ਵੈਦਿਕ ਪੰਡਿਤ",
            "ਕਾਲ ਸਰਪ ਦੋਸ਼, ਰੁਦ੍ਰਾਭਿਸ਼ੇਕ ਅਤੇ ਸਾਰੀਆਂ ਵੈਦਿਕ ਪੂਜਾਵਾਂ ਦੇ ਮਾਹਰ"
        ],
        availabilityHeading: "🗓 24×7 ਉਪਲਬਧ — ਹਰ ਰੋਜ਼",
        availabilityLocation: "📍 ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ, ਨਾਸਿਕ, ਮਹਾਰਾਸ਼ਟਰ — 422212",
        availabilityHome: "🏠 ਘਰ ਵਿੱਚ ਪੂਜਾ ਸੇਵਾ ਵੀ ਉਪਲਬਧ ਹੈ",
        callBtn: "ਕਾਲ ਕਰੋ",
        whatsappBtn: "ਵਟਸਐਪ ਸਲਾਹ"
    }
};
export const CONTACT_HERO_TRANSLATIONS: Record<HeroLangCode, {
    eyebrow: string;
    h1Start: string;
    h1Highlight: string;
    subheadingStart: string;
    subheadingHighlight1: string;
    subheadingMiddle: string;
    subheadingHighlight2: string;
    subheadingEnd: string;
    supportStart: string;
    supportHighlight: string;
    supportEnd: string;
    waBtn: string;
    callBtn: string;
    waMsg: string;
}> = {
    hi: {
        eyebrow: "🕉️ विश्वसनीय वैदिक सेवाएं · त्र्यंबकेश्वर नाशिक",
        h1Start: "सर्व दोष निवारण पंडित ",
        h1Highlight: "त्र्यंबकेश्वर नाशिक में",
        subheadingStart: "काल सर्प दोष पूजा, नारायण नागबली, रुद्राभिषेक और सभी वैदिक अनुष्ठानों के लिए ",
        subheadingHighlight1: "त्र्यंबकेश्वर में ",
        subheadingMiddle: "अनुभवी ",
        subheadingHighlight2: "पंडित जी",
        subheadingEnd: " बुक करें।",
        supportStart: "दशकों से नाशिक और त्र्यंबकेश्वर में भक्तों की सेवा कर रहे प्रामाणिक ब्राह्मण ",
        supportHighlight: "नाशिक पंडित जी",
        supportEnd: " के साथ प्रामाणिक वैदिक सेवाएं।",
        waBtn: "💬 व्हाट्सएप से बुक करें",
        callBtn: "📞 पंडित जी को कॉल करें",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    en: {
        eyebrow: "🕉️ Trusted Vedic Services · Trimbakeshwar Nashik",
        h1Start: "Sarva Dosh Nivaran Pandit ",
        h1Highlight: "in Trimbakeshwar Nashik",
        subheadingStart: "Book experienced ",
        subheadingHighlight1: "Pandit Ji in Trimbakeshwar",
        subheadingMiddle: " for ",
        subheadingHighlight2: "Kaal Sarp Dosh Puja",
        subheadingEnd: ", Narayan Nagbali, Rudrabhishek and all Vedic rituals.",
        supportStart: "Trusted Vedic services with authentic Brahmin ",
        supportHighlight: "Nashik Pandit Ji",
        supportEnd: " serving devotees across Nashik and Trimbakeshwar since decades.",
        waBtn: "💬 Book via WhatsApp",
        callBtn: "📞 Call Pandit Ji",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    mr: {
        eyebrow: "🕉️ विश्वसनीय वैदिक सेवा · त्र्यंबकेश्वर नाशिक",
        h1Start: "सर्व दोष निवारण पंडित ",
        h1Highlight: "त्र्यंबकेश्वर नाशिक मध्ये",
        subheadingStart: "काल सर्प दोष पूजा, नारायण नागबली, रुद्राभिषेक आणि सर्व वैदिक अनुष्ठानांसाठी ",
        subheadingHighlight1: "त्र्यंबकेश्वरमध्ये ",
        subheadingMiddle: "अनुभवी ",
        subheadingHighlight2: "पंडित जी",
        subheadingEnd: " बुक करा.",
        supportStart: "दशकांपासून नाशिक आणि त्र्यंबकेश्वरमधील भाविकांची सेवा करणारे अस्सल ब्राह्मण ",
        supportHighlight: "नाशिक पंडित जी",
        supportEnd: " यांच्यासोबत विश्वसनीय वैदिक सेवा.",
        waBtn: "💬 व्हॉट्सॲपवरून बुक करा",
        callBtn: "📞 पंडित जींना कॉल करा",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    gu: {
        eyebrow: "🕉️ વિશ્વસનીય વૈદિક સેવાઓ · ત્ર્યંબકેશ્વર નાસિક",
        h1Start: "સર્વ દોષ નિવારણ પંડિત ",
        h1Highlight: "ત્ર્યંબકેશ્વર નાસિકમાં",
        subheadingStart: "કાલ સર્પ દોષ પૂજા, નારાયણ નાગબલી, રુદ્રાભિષેક અને તમામ વૈદિક પૂજાઓ માટે ",
        subheadingHighlight1: "ત્ર્યંબકેશ્વરમાં ",
        subheadingMiddle: "અનુભવી ",
        subheadingHighlight2: "પંડિત જી",
        subheadingEnd: " બુક કરો.",
        supportStart: "દાયકાઓથી નાસિક અને ત્ર્યંબકેશ્વરમાં ભક્તોની સેવા કરી રહેલા પ્રમાણિક બ્રાહ્મણ ",
        supportHighlight: "નાસિક પંડિત જી",
        supportEnd: " સાથે વિશ્વસનીય વૈદિક સેવાઓ.",
        waBtn: "💬 વ્હોટ્સએપ દ્વારા બુક કરો",
        callBtn: "📞 પંડિત જીને કૉલ કરો",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    te: {
        eyebrow: "🕉️ విశ్వసనీయ వేద సేవలు · త్రయంబకేశ్వర్ నాసిక్",
        h1Start: "సర్వ దోష నివారణ పండిట్ ",
        h1Highlight: "త్రయంబకేశ్వర్ నాసిక్‌లో",
        subheadingStart: "కాలసర్ప దోష పూజ, నారాయణ నాగబలి, రుద్రాభిషేకం మరియు అన్ని వేద ఆచారాల కొరకు ",
        subheadingHighlight1: "త్రయంబకేశ్వర్‌లోని ",
        subheadingMiddle: "అనుభవజ్ఞులైన ",
        subheadingHighlight2: "పండిట్ జీ",
        subheadingEnd: "ని బుక్ చేసుకోండి.",
        supportStart: "దశాబ్దాలుగా నాసిక్ మరియు త్రయంబకేశ్వర్ వ్యాప్తంగా భక్తులకు సేవ చేస్తున్న ప్రామాణిక బ్రాహ్మణ ",
        supportHighlight: "నాసిక్ పండిట్ జీ",
        supportEnd: "తో విశ్వసనీయ వేద సేవలు.",
        waBtn: "💬 వాట్సాప్ ద్వారా బుక్ చేయండి",
        callBtn: "📞 పండిట్ జీకి కాల్ చేయండి",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    kn: {
        eyebrow: "🕉️ ವಿಶ್ವಾಸಾರ್ಹ ವೈದಿಕ ಸೇವೆಗಳು · ತ್ರಯಂಬಕೇಶ್ವರ ನಾಸಿಕ್",
        h1Start: "ಸರ್ವ ದೋಷ ನಿವಾರಣ ಪಂಡಿತರು ",
        h1Highlight: "ತ್ರಯಂಬಕೇಶ್ವರ ನಾಸಿಕ್‌ನಲ್ಲಿ",
        subheadingStart: "ಕಾಳಸರ್ಪ ದೋಷ ಪೂಜೆ, ನಾರಾಯಣ ನಾಗಬಲಿ, ರುದ್ರಾಭಿಷೇಕ ಮತ್ತು ಎಲ್ಲಾ ವೈದಿಕ ಆಚರಣೆಗಳಿಗಾಗಿ ",
        subheadingHighlight1: "ತ್ರಯಂಬಕೇಶ್ವರದಲ್ಲಿ ",
        subheadingMiddle: "ಅನುಭವಿ ",
        subheadingHighlight2: "ಪಂಡಿತ್ ಜಿ",
        subheadingEnd: " ಅವರನ್ನು ಬುಕ್ ಮಾಡಿ.",
        supportStart: "ದಶಕಗಳಿಂದ ನಾಸಿಕ್ ಮತ್ತು ತ್ರಯಂಬಕೇಶ್ವರದಲ್ಲಿ ಭಕ್ತರಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿರುವ ಅಧಿಕೃತ ಬ್ರಾಹ್ಮಣ ",
        supportHighlight: "ನಾಸಿಕ್ ಪಂಡಿತ್ ಜಿ",
        supportEnd: " ಅವರೊಂದಿಗೆ ವಿಶ್ವಾಸಾರ್ಹ ವೈದಿಕ ಸೇವೆಗಳು.",
        waBtn: "💬 ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಬುಕ್ ಮಾಡಿ",
        callBtn: "📞 ಪಂಡಿತ್ ಜಿ ಅವರಿಗೆ ಕರೆ ಮಾಡಿ",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    bn: {
        eyebrow: "🕉️ বিশ্বস্ত বৈদিক পরিষেবা · ত্র্যম্বকেশ্বর নাশিক",
        h1Start: "সর্ব দোষ নিবারণ পণ্ডিত ",
        h1Highlight: "ত্র্যম্বকেশ্বরে নাশিকে",
        subheadingStart: "কাল সর্প দোষ পূজা, নারায়ণ নাগবলি, রুদ্রাভিষেক এবং সমস্ত বৈদিক আচার-অনুষ্ঠানের জন্য ",
        subheadingHighlight1: "ত্র্যম্বকেশ্বরে ",
        subheadingMiddle: "অভিজ্ঞ ",
        subheadingHighlight2: "পণ্ডিত জী",
        subheadingEnd: "-কে বুক করুন।",
        supportStart: "দশকের পর দশক ধরে নাশিক এবং ত্র্যম্বকেশ্বর জুড়ে ভক্তদের সেবা করে আসা খাঁটি ব্রাহ্মণ ",
        supportHighlight: "নাশিক পণ্ডিত জী",
        supportEnd: "-এর সাথে নির্ভরযোগ্য বৈদিক পরিষেবা।",
        waBtn: "💬 হোয়াটসঅ্যাপে বুক করুন",
        callBtn: "📞 পণ্ডিত জীকে কল করুন",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    },
    pa: {
        eyebrow: "🕉️ ਭਰੋਸੇਮੰਦ ਵੈਦਿਕ ਸੇਵਾਵਾਂ · ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਨਾਸਿਕ",
        h1Start: "ਸਰਵ ਦੋਸ਼ ਨਿਵਾਰਣ ਪੰਡਿਤ ",
        h1Highlight: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਨਾਸਿਕ ਵਿੱਚ",
        subheadingStart: "ਕਾਲ ਸਰਪ ਦੋਸ਼ ਪੂਜਾ, ਨਾਰਾਇਣ ਨਾਗਬਲੀ, ਰੁਦ੍ਰਾਭਿਸ਼ੇਕ ਅਤੇ ਸਾਰੀਆਂ ਵੈਦਿਕ ਰਸਮਾਂ ਲਈ ",
        subheadingHighlight1: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਵਿੱਚ ",
        subheadingMiddle: "ਤਜਰਬੇਕਾਰ ",
        subheadingHighlight2: "ਪੰਡਿਤ ਜੀ",
        subheadingEnd: " ਬੁੱਕ ਕਰੋ।",
        supportStart: "ਦਹਾਕਿਆਂ ਤੋਂ ਨਾਸਿਕ ਅਤੇ ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਵਿੱਚ ਭਗਤਾਂ ਦੀ ਸੇਵਾ ਕਰ ਰਹੇ ਪ੍ਰਮਾਣਿਕ ਬ੍ਰਾਹਮਣ ",
        supportHighlight: "ਨਾਸਿਕ ਪੰਡਿਤ ਜੀ",
        supportEnd: " ਨਾਲ ਭਰੋਸੇਯੋਗ ਵੈਦਿਕ ਸੇਵਾਵਾਂ।",
        waBtn: "💬 ਵਟਸਐਪ ਰਾਹੀਂ ਬੁੱਕ ਕਰੋ",
        callBtn: "📞 ਪੰਡਿਤ ਜੀ ਨੂੰ ਕਾਲ ਕਰੋ",
        waMsg: "Namaste Pandit Ji! Mujhe puja booking karni hai. Please details batayein."
    }
};

export const SERVICES_HERO_TRANSLATIONS: Record<HeroLangCode, {
    eyebrow: string;
    h1Start: string;
    h1Highlight: string;
    descStart: string;
    descHighlight1: string;
    descMiddle: string;
    descHighlight2: string;
    descEnd: string;
    badge1: string;
    badge2: string;
    badge3: string;
}> = {
    hi: {
        eyebrow: "🕉️ पवित्र वैदिक अनुष्ठान",
        h1Start: "सभी पूजा सेवाएं",
        h1Highlight: "त्र्यंबकेश्वर",
        descStart: "पवित्र त्र्यंबकेश्वर ज्योतिर्लिंग, नाशिक में प्रामाणिक ",
        descHighlight1: "वैदिक पूजा अनुष्ठानों",
        descMiddle: " का अनुभव करें। हमारे अनुभवी ",
        descHighlight2: "त्र्यंबकेश्वर पंडित जी",
        descEnd: " उचित संस्कृत मंत्रों और पारंपरिक शास्त्रोक्त विधि के साथ हर अनुष्ठान संपन्न कराते हैं - जिससे सच्चा आध्यात्मिक लाभ सुनिश्चित होता है।",
        badge1: "🏛️ त्र्यंबकेश्वर ज्योतिर्लिंग",
        badge2: "📿 ५००+ पूजा सम्पन्न",
        badge3: "🕉️ वैदिक शास्त्रोक्त विधि"
    },
    en: {
        eyebrow: "🕉️ Sacred Vedic Ceremonies",
        h1Start: "All Puja Services",
        h1Highlight: "Trimbakeshwar",
        descStart: "Experience authentic ",
        descHighlight1: "Vedic puja rituals",
        descMiddle: " at the sacred Trimbakeshwar Jyotirlinga, Nashik. Our experienced ",
        descHighlight2: "Trimbakeshwar Pandit Ji",
        descEnd: " performs every ceremony with proper Sanskrit mantras and traditional Shastrokta vidhi — ensuring true spiritual benefit.",
        badge1: "🏛️ Trimbakeshwar Jyotirlinga",
        badge2: "📿 500+ Pujas Performed",
        badge3: "🕉️ Vedic Shastrokta Vidhi"
    },
    mr: {
        eyebrow: "🕉️ पवित्र वैदिक अनुष्ठान",
        h1Start: "सर्व पूजा सेवा",
        h1Highlight: "त्र्यंबकेश्वर",
        descStart: "पवित्र त्र्यंबकेश्वर ज्योतिर्लिंग, नाशिकमध्ये अस्सल ",
        descHighlight1: "वैदिक पूजा अनुष्ठानांचा",
        descMiddle: " अनुभव घ्या. आमचे अनुभवी ",
        descHighlight2: "त्र्यंबकेश्वर पंडित जी",
        descEnd: " योग्य संस्कृत मंत्र आणि पारंपारिक शास्त्रोक्त विधीसह प्रत्येक अनुष्ठान करतात - जेणेकरून खरा अध्यात्मिक लाभ मिळेल.",
        badge1: "🏛️ त्र्यंबकेश्वर ज्योतिर्लिंग",
        badge2: "📿 ५००+ पूजा संपन्न",
        badge3: "🕉️ वैदिक शास्त्रोक्त विधी"
    },
    gu: {
        eyebrow: "🕉️ પવિત્ર વૈદિક અનુષ્ઠાન",
        h1Start: "તમામ પૂજા સેવાઓ",
        h1Highlight: "ત્ર્યંબકેશ્વર",
        descStart: "પવિત્ર ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ, નાસિકમાં પ્રમાણિક ",
        descHighlight1: "વૈદિક પૂજા અનુષ્ઠાનોનો",
        descMiddle: " અનુભવ કરો. અમારા અનુભવી ",
        descHighlight2: "ત્ર્યંબકેશ્વર પંડિત જી",
        descEnd: " યોગ્ય સંસ્કૃત મંત્રો અને પરંપરાગત શાસ્ત્રોક્ત વિધિ સાથે દરેક અનુષ્ઠાન કરાવે છે - વાસ્તવિક આધ્યાત્મિક લાભ સુનિશ્ચિત કરે છે.",
        badge1: "🏛️ ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ",
        badge2: "📿 ૫૦૦+ પૂજા સંપન્ન",
        badge3: "🕉️ વૈદિક શાસ્ત્રોક્ત વિધિ"
    },
    te: {
        eyebrow: "🕉️ పవిత్ర వైదిక ఆచారాలు",
        h1Start: "అన్ని పూజా సేవలు",
        h1Highlight: "త్రయంబకేశ్వర్",
        descStart: "పవిత్ర త్రయంబకేశ్వర్ జ్యోతిర్లింగం, నాసిక్‌లో ప్రామాణిక ",
        descHighlight1: "వైదిక పూజా ఆచారాలను",
        descMiddle: " అనుభవించండి. మన అనుభవజ్ఞులైన ",
        descHighlight2: "త్రయంబకేశ్వర్ పండిట్ జీ",
        descEnd: " సరైన సంస్కృత మంత్రాలు మరియు సాంప్రదాయ శాస్త్రోక్త పద్ధతితో ప్రతి వేడుకను నిర్వహిస్తారు - నిజమైన ఆధ్యాత్మిక ప్రయోజనాన్ని నిర్ధారిస్తారు.",
        badge1: "🏛️ త్రయంబకేశ్వర్ జ్యోతిర్లింగం",
        badge2: "📿 500+ పూజలు నిర్వహించబడ్డాయి",
        badge3: "🕉️ వైదిక శాస్త్రోక్త పద్ధతి"
    },
    kn: {
        eyebrow: "🕉️ ಪವಿತ್ರ ವೈದಿಕ ಆಚರಣೆಗಳು",
        h1Start: "ಎಲ್ಲಾ ಪೂಜಾ ಸೇವೆಗಳು",
        h1Highlight: "ತ್ರಯಂಬಕೇಶ್ವರ",
        descStart: "ಪವಿತ್ರ ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ, ನಾಸಿಕ್‌ನಲ್ಲಿ ಅಧಿಕೃತ ",
        descHighlight1: "ವೈದಿಕ ಪೂಜಾ ಆಚರಣೆಗಳನ್ನು",
        descMiddle: " ಅನುಭವಿಸಿ. ನಮ್ಮ ಅನುಭವಿ ",
        descHighlight2: "ತ್ರಯಂಬಕೇಶ್ವರ ಪಂಡಿತ್ ಜಿ",
        descEnd: " ಅವರು ಸರಿಯಾದ ಸಂಸ್ಕೃತ ಮಂತ್ರಗಳು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಶಾಸ್ತ್ರೋಕ್ತ ವಿಧಿಯೊಂದಿಗೆ ಪ್ರತಿಯೊಂದು ಸಮಾರಂಭವನ್ನು ಮಾಡುತ್ತಾರೆ - ನಿಜವಾದ ಆಧ್ಯಾತ್ಮಿಕ ಲಾಭವನ್ನು ಖಚಿತಪಡಿಸುತ್ತಾರೆ.",
        badge1: "🏛️ ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
        badge2: "📿 500+ ಪೂಜೆಗಳನ್ನು ಮಾಡಲಾಗಿದೆ",
        badge3: "🕉️ ವೈದಿಕ ಶಾಸ್ತ್ರೋಕ್ತ ವಿಧಿ"
    },
    bn: {
        eyebrow: "🕉️ পবিত্র বৈদিক অনুষ্ঠান",
        h1Start: "সমস্ত পূজা পরিষেবা",
        h1Highlight: "ত্র্যম্বকেশ্বর",
        descStart: "পবিত্র ত্র্যম্বকেশ্বর জ্যোতির্লিঙ্গ, নাশিকে প্ৰকৃত ",
        descHighlight1: "বৈদিক পূজা আচার-অনুষ্ঠানের",
        descMiddle: " অভিজ্ঞতা লাভ করুন। আমাদের অভিজ্ঞ ",
        descHighlight2: "ত্র্যম্বকেশ্বরের পণ্ডিত জী",
        descEnd: " যথাযথ সংস্কৃত মন্ত্র এবং ঐতিহ্যবাহী শাস্ত্রোক্ত বিধির সাথে প্রতিটি আচার-অনুষ্ঠান করেন - যা প্রকৃত আধ্যাত্মিক সুফল নিশ্চিত করে।",
        badge1: "🏛️ ত্র্যম্বকেশ্বর জ্যোতির্লিঙ্গ",
        badge2: "📿 ৫০০+ পূজা সম্পন্ন",
        badge3: "🕉️ বৈদিক শাস্ত্রোক্ত বিধি"
    },
    pa: {
        eyebrow: "🕉️ ਪਵਿੱਤਰ ਵੈਦਿਕ ਰਸਮਾਂ",
        h1Start: "ਸਾਰੀਆਂ ਪੂਜਾ ਸੇਵਾਵਾਂ",
        h1Highlight: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ",
        descStart: "ਪਵਿੱਤਰ ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਜਯੋਤਿਰਲਿੰਗ, ਨਾਸਿਕ ਵਿਖੇ ਪ੍ਰਮਾਣਿਕ ",
        descHighlight1: "ਵੈਦਿਕ ਪੂਜਾ ਰਸਮਾਂ ਦਾ",
        descMiddle: " ਅਨੁਭਵ ਕਰੋ। ਸਾਡੇ ਤਜਰਬੇਕਾਰ ",
        descHighlight2: "ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਪੰਡਿਤ ਜੀ",
        descEnd: " ਸਹੀ ਸੰਸਕ੍ਰਿਤ ਮੰਤਰਾਂ ਅਤੇ ਰਵਾਇਤੀ ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਵਿਧੀ ਨਾਲ ਹਰ ਰਸਮ ਸੰਪੰਨ ਕਰਦੇ ਹਨ - ਜਿਸ ਨਾਲ ਸੱਚਾ ਆਤਮਿਕ ਲਾਭ ਯਕੀਨੀ ਹੁੰਦਾ ਹੈ।",
        badge1: "🏛️ ਤ੍ਰਿੰਬਕੇਸ਼ਵਰ ਜਯੋਤਿਰਲਿੰਗ",
        badge2: "📿 500+ ਪੂਜਾਵਾਂ ਸੰਪੰਨ",
        badge3: "🕉️ ਵੈਦਿਕ ਸ਼ਾਸਤਰੋਕਤ ਵਿਧੀ"
    }
};
