export interface TranslationSet {
  // Navigation & Header
  home: string;
  jharkhand: string;
  india: string;
  politics: string;
  sports: string;
  entertainment: string;
  technology: string;
  education: string;
  jobs: string;
  world: string;
  liveUpdates: string;
  aboutUs: string;
  contactUs: string;
  adminPortal: string;
  toggleDarkMode: string;
  toggleLightMode: string;
  searchPlaceholder: string;
  sloganSmall: string;
  sloganLarge: string;
  fairVoice: string;
  weatherInfo: string;
  joinUs: string;

  // Ticker
  breakingNewsLabel: string;

  // Sidebar
  sponsoredAd: string;
  placeAdHere: string;
  contactUsButton: string;
  trendingNews: string;
  views: string;
  newsletterTitle: string;
  newsletterDesc: string;
  emailPlaceholder: string;
  subscribedSuccess: string;
  whatsappTitle: string;
  whatsappDesc: string;
  whatsappButton: string;

  // Footer
  aboutDesc: string;
  categoriesLabel: string;
  guidelinesLabel: string;
  privacyPolicy: string;
  editorLogin: string;
  officeHQTitle: string;
  officeHQAddr: string;
  footerRights: string;
  footerSlogan: string;

  // Home Feed
  filterActive: string;
  filterLabel: string;
  filterCategory: string;
  filterSearch: string;
  filterLive: string;
  clearFilter: string;
  noArticles: string;
  backToHome: string;
  featuredVisualNews: string;
  breakingLabel: string;
  readMore: string;
  latestNewsBulletin: string;
  relatedNews: string;
  moreInfo: string;

  // ArticleDetail
  backButton: string;
  authorSubtitle: string;
  viewsUnit: string;
  shareTitle: string;
  whatsappShareBtn: string;
  copyLinkTooltip: string;
  photoSource: string;
  readersOpinion: string;
  writeOpinion: string;
  opinionSuccess: string;
  yourName: string;
  nameExample: string;
  yourOpinion: string;
  opinionPlaceholder: string;
  addOpinionBtn: string;
  noComments: string;
  firstCommentInvite: string;
  commentAuthorPrefix: string;

  // StaticPages - About
  aboutPageTitle: string;
  aboutPageSubtitle: string;
  aboutPageVibe: string;
  aboutStoryTitle: string;
  aboutStoryPara1: string;
  aboutStoryPara2: string;
  aboutStoryPara3: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;

  // StaticPages - Contact
  contactPageTitle: string;
  contactPageSubtitle: string;
  contactOfficeTitle: string;
  contactOfficeVal: string;
  contactEmailTitle: string;
  contactEmailVal: string;
  contactPhoneTitle: string;
  contactPhoneVal: string;
  contactFormTitle: string;
  contactFormSuccess: string;
  contactFormSuccessDesc: string;
  contactFormName: string;
  contactFormEmail: string;
  contactFormPhone: string;
  contactFormCategory: string;
  contactFormMessage: string;
  contactFormMessagePlaceholder: string;
  contactFormSubmit: string;
  contactFormOpt1: string;
  contactFormOpt2: string;
  contactFormOpt3: string;
  contactFormOpt4: string;

  // StaticPages - Privacy
  privacyPageTitle: string;
  privacyPageSubtitle: string;
  privacySec1Title: string;
  privacySec1Para1: string;
  privacySec1Para2: string;
  privacySec2Title: string;
  privacySec2Para: string;
  privacySec3Title: string;
  privacySec3Para: string;
}

export const translations: Record<"hi" | "en", TranslationSet> = {
  hi: {
    home: "मुख्य पृष्ठ",
    jharkhand: "झारखंड",
    india: "देश",
    politics: "राजनीति",
    sports: "खेल",
    entertainment: "मनोरंजन",
    technology: "टेक",
    education: "शिक्षा",
    jobs: "नौकरियां",
    world: "देश-विदेश",
    liveUpdates: "लाइव अपडेट्स",
    aboutUs: "हमारे बारे में",
    contactUs: "संपर्क करें",
    adminPortal: "एडमिन पोर्टल",
    toggleDarkMode: "डार्क मोड",
    toggleLightMode: "लाइट मोड",
    searchPlaceholder: "ताज़ा खबरें खोजें...",
    sloganSmall: "निष्पक्ष आवाज़",
    sloganLarge: "सच्चा पत्रकारिता, जन-जन का अधिकार।",
    fairVoice: "झारखंड स्वाभिमान की निष्पक्ष आवाज़",
    weatherInfo: "रांची (Ranchi): 28°C, मुख्यत: साफ़",
    joinUs: "हमसे जुड़ें",

    breakingNewsLabel: "ताज़ा ख़बर (Breaking)",

    sponsoredAd: "प्रायोजित विज्ञापन (Sponsored Ad)",
    placeAdHere: "यहाँ विज्ञापन लगाएं",
    contactUsButton: "संपर्क करें",
    trendingNews: "चर्चित ख़बरें (Trending News)",
    views: "व्यूज",
    newsletterTitle: "अबुआ हक न्यूज़लेटर",
    newsletterDesc: "झारखंड और देश-विदेश की सबसे महत्वपूर्ण ख़बरें सीधे अपने ईमेल पर प्राप्त करें। निःशुल्क सदस्यता लें।",
    emailPlaceholder: "अपना ईमेल पता दर्ज करें",
    subscribedSuccess: "🎉 सदस्यता के लिए धन्यवाद! हम जल्द ही संपर्क करेंगे।",
    whatsappTitle: "व्हाट्सएप पर जुड़ें",
    whatsappDesc: "क्या आप चाहते हैं सबसे पहले ख़बरें आपके फ़ोन पर मिलें? अभी नीचे दिए लिंक पर क्लिक करके हमारे चैनल से जुड़ें।",
    whatsappButton: "व्हाट्सएप ग्रुप ज्वाइन करें",

    aboutDesc: "अबुआ हक NEWS (Our Right News) झारखंड और भारत का एक अग्रणी और सबसे निष्पक्ष डिजिटल हिंदी समाचार गंतव्य है। हम झारखंड के आदिवासी इतिहास, स्थानीय संस्कृति, ज्वलंत राजनीति और जमीनी आवाज़ को मुख्यधारा में विशेष स्थान देने के लिए संकल्पित हैं।",
    categoriesLabel: "श्रेणियां (Categories)",
    guidelinesLabel: "नीति एवं सहायता (Guidelines)",
    privacyPolicy: "गोपनीयता नीति (Privacy Policy)",
    editorLogin: "संपादक लॉगिन (Editor Login)",
    officeHQTitle: "मुख्य कार्यालय (Ranchi H.Q.)",
    officeHQAddr: "अबुआ हक मीडिया क्लब, सर्कुलर रोड, लालपुर, रांची - 834001, झारखंड।",
    footerRights: "© 2026 अबुआ हक NEWS पोर्टल. सर्वाधिकार सुरक्षित। सभी समाचार सामग्री पीटीआई समाचार एजेंसी और स्वतंत्र संवाददाताओं के सौजन्य से।",
    footerSlogan: "झारखंड स्वाभिमान की निष्पक्ष आवाज़",

    filterActive: "फ़िल्टर किया हुआ परिणाम",
    filterLabel: "फ़िल्टर परिणाम",
    filterCategory: "श्रेणी",
    filterSearch: "खोज परिणाम",
    filterLive: "लाइव न्यूज़ बुलेटिन",
    clearFilter: "फ़िल्टर हटाएं",
    noArticles: "इस अनुरोध के लिए कोई समाचार लेख उपलब्ध नहीं हैं।",
    backToHome: "मुख्य पृष्ठ पर लौटें",
    featuredVisualNews: "प्रमुख विजुअल समाचार",
    breakingLabel: "ब्रेकिंग न्यूज़",
    readMore: "पूरी खबर पढ़ें",
    latestNewsBulletin: "ताज़ा समाचार बुलेटिन (Latest News)",
    relatedNews: "मिलते-जुलते समाचार",
    moreInfo: "अधिक जानकारी लें",

    backButton: "मुख्य पृष्ठ पर लौटें",
    authorSubtitle: "संपादक, अबुआ हक ब्यूरो",
    viewsUnit: "व्यूज",
    shareTitle: "शेयर करें",
    whatsappShareBtn: "वाह्ट्सएप",
    copyLinkTooltip: "लिंक कॉपी करें",
    photoSource: "स्रोत: पीटीआई स्वतंत्र फोटो जर्नलिस्ट नेटवर्क | सभी अधिकार सुरक्षित।",
    readersOpinion: "पाठकों की राय",
    writeOpinion: "खबर पर अपनी राय दें",
    opinionSuccess: "🎉 आपकी राय सफलतापूर्वक सबमिट कर दी गई है!",
    yourName: "आपका शुभ नाम *",
    nameExample: "उदा. रमेश कुमार साहू",
    yourOpinion: "आपकी राय या संदेश *",
    opinionPlaceholder: "इस खबर के बारे में क्या आप सहमत हैं? अपनी टिप्पणी दर्ज करें...",
    addOpinionBtn: "अपनी राय जोड़ें",
    noComments: "इस खबर पर अभी तक कोई टिप्पणी नहीं है। पहली टिप्पणी लिखकर अपनी राय दें!",
    firstCommentInvite: "पहली टिप्पणी लिखकर अपनी राय दें!",
    commentAuthorPrefix: "पाठक",

    aboutPageTitle: "हमारे बारे में (अबुआ हक NEWS)",
    aboutPageSubtitle: "झारखंड की अस्मिता, जनमुद्दे और सांस्कृतिक ऐतिहासिक मूल्यों को समर्पित अग्रणी हिंदी समाचार संस्थान।",
    aboutPageVibe: "स्थानीय आवाज़ को वैश्विक पहचान दिलाने का संकल्प।",
    aboutStoryTitle: "हमारी कहानी और संकल्प",
    aboutStoryPara1: "'अबुआ हक NEWS' की स्थापना निष्पक्ष, निर्भीक और पारदर्शी पत्रकारिता के उद्देश्य से की गई है। 'अबुआ' शब्द झारखंड के महान क्रांतिकारी बिरसा मुंडा के अमर नारे 'अबुआ दिशुम अबुआ राज' (हमारा देश, हमारा शासन) से प्रेरित है। इसका शाब्दिक अर्थ है - 'हमारा अधिकार समाचार'।",
    aboutStoryPara2: "आज डिजिटल युग में जहां सूचनाओं की बाढ़ है, वहीं स्थानीय मुद्दों, जल-जंगल-जमीन की समस्याओं और ग्रामीण हाशिये की आवाज़ मुख्यधारा के मीडिया से अक्सर ओझल हो जाती है। हम इस अंतर को पाटने और झारखंड की 3.5 करोड़ जनता की आशाओं, आकांक्षाओं, और उनके संघर्षों को मुखरता से सामने रखने के लिए समर्पित हैं।",
    aboutStoryPara3: "हमारा मुख्यालय रांची, झारखंड में स्थित है, और राज्य के सभी 24 जिलों के सुदूर ग्रामीण क्षेत्रों में फैले संवाददाताओं के नेटवर्क के साथ, हम आपके लिए त्वरित और शत-प्रतिशत प्रामाणिक समाचार लेकर आते हैं।",
    pillar1Title: "निष्पक्षता",
    pillar1Desc: "हम किसी भी राजनीतिक दल, दबाव समूह या कॉर्पोरेट घराने से स्वतंत्र होकर काम करते हैं।",
    pillar2Title: "सच्चाई",
    pillar2Desc: "हर खबर की गहन पुष्टि होने के बाद ही उसे आप तक पहुंचाया जाता है; सनसनीखेज मीडिया से दूरी।",
    pillar3Title: "स्वाभिमान",
    pillar3Desc: "झारखंडी कला, सोहराय चित्रकला, क्षेत्रीय भाषाओं और लोक संस्कृति को विशेष मंच प्रदान करना।",

    contactPageTitle: "हमसे संपर्क करें",
    contactPageSubtitle: "क्या आपके पास कोई विशेष समाचार है? या विज्ञापन से जुड़ा कोई सुझाव? हमें अभी संदेश लिखें।",
    contactOfficeTitle: "पता (Office HQ)",
    contactOfficeVal: "सर्कुलर रोड, लालपुर, रांची - 834001, झारखंड।",
    contactEmailTitle: "ईमेल (Email Address)",
    contactEmailVal: "contact@abuahaknews.com",
    contactPhoneTitle: "मोबाइल (Phone Line)",
    contactPhoneVal: "+91 651-25X-XXXX",
    contactFormTitle: "संवाददाता संदेश प्रपत्र (Write to Desk)",
    contactFormSuccess: "आपका संदेश सफलतापूर्वक डेस्क को भेज दिया गया है!",
    contactFormSuccessDesc: "समाचार संपादक 24 घंटे के भीतर आपके संदेश और दिए गए ईमेल आईडी पर संपर्क करेंगे।",
    contactFormName: "आपका नाम *",
    contactFormEmail: "ईमेल पता *",
    contactFormPhone: "मोबाइल नंबर",
    contactFormCategory: "संदेश का वर्गीकरण",
    contactFormMessage: "आपका विस्तृत संदेश या समाचार कड़ियां *",
    contactFormMessagePlaceholder: "खबर या सुझाव के संदर्भ की संपूर्ण जानकारी यहाँ लिखें...",
    contactFormSubmit: "डेस्क को संदेश भेजें",
    contactFormOpt1: "सुझाव या सामान्य प्रतिक्रिया (Feedback)",
    contactFormOpt2: "महत्वपूर्ण समाचार इनपुट (News Tip)",
    contactFormOpt3: "विज्ञापन पूछताछ (Business Ads)",
    contactFormOpt4: "लेख में त्रुटि रिपोर्ट (Report Error)",

    privacyPageTitle: "गोपनीयता नीति (Privacy Policy)",
    privacyPageSubtitle: "अंतिम अपडेट तिथि: 5 जून 2026 | अबुआ हक NEWS डिजिटल सुरक्षा मानक",
    privacySec1Title: "1. डेटा संग्रह और सुरक्षा",
    privacySec1Para1: "अबुआ हक NEWS आपकी निजता का पूर्ण सम्मान करता है। हम केवल वही बुनियादी डेटा एकत्र करते हैं जो हमारी उपयोगकर्ता सेवाओं (जैसे स्कॉलरशिप न्यूज़लेटर सब्सक्रिप्शन, कमेंट्स पोस्टिंग, और संपर्क फॉर्म) को और अधिक सुचारू बनाने के लिए आवश्यक है।",
    privacySec1Para2: "हम आपका कोई भी संवेदनशील व्यक्तिगत डेटा कभी भी किसी तीसरे पक्ष (Third party validation) या विज्ञापनों के वितरण के लिए साझा नहीं करते हैं। सभी एकत्रित डेटा को हमारे सुरक्षित सर्वर पर कूटबद्ध करके रखा जाता है।",
    privacySec2Title: "2. कुकीज़ का उपयोग (Cookies)",
    privacySec2Para: "हम वेबसाइट नेविगेशन अनुभव, खोज परिणामों और डार्क मोड जैसी आपकी प्राथमिकताओं को सर्वर-साइड याद रखने के लिए मानक क्लाइंट-साइड ब्राउज़र कुकीज़ का उपयोग करते हैं। आप किसी भी समय अपनी ब्राउज़र सेटिंग्स के माध्यम से इन कुकीज़ को बंद कर सकते हैं।",
    privacySec3Title: "3. सुधारात्मक नीतियां",
    privacySec3Para: "प्रतिक्रिया या समाचारों के सुधार के लिए संपर्क फ़ॉर्म के ज़रिये आप कभी भी हमारे संपादक मंडल से सम्पर्क कर सकते हैं। हमारा संपादक मंडल हमेशा पत्रकारिता आचार संहिता (Press Council standards) के तहत त्रुटियों के त्वरित सुधार के लिए तत्पर है।"
  },
  en: {
    home: "Home",
    jharkhand: "Jharkhand",
    india: "National",
    politics: "Politics",
    sports: "Sports",
    entertainment: "Entertainment",
    technology: "Tech",
    education: "Education",
    jobs: "Jobs",
    world: "World",
    liveUpdates: "Live Updates",
    aboutUs: "About Us",
    contactUs: "Contact Us",
    adminPortal: "Admin Portal",
    toggleDarkMode: "Dark Mode",
    toggleLightMode: "Light Mode",
    searchPlaceholder: "Search latest news...",
    sloganSmall: "Fair Voice",
    sloganLarge: "True journalism, the right of every citizen.",
    fairVoice: "The Unbiased Voice of Jharkhand's Self-Respect",
    weatherInfo: "Ranchi: 28°C, Mostly Clear",
    joinUs: "Join Us",

    breakingNewsLabel: "Breaking News",

    sponsoredAd: "Sponsored Ad",
    placeAdHere: "Advertise with Us",
    contactUsButton: "Contact Us",
    trendingNews: "Trending News",
    views: "views",
    newsletterTitle: "Abua Hak Newsletter",
    newsletterDesc: "Get the most crucial news of Jharkhand and the nation sent straight to your email. Subscribe for free.",
    emailPlaceholder: "Enter your email address",
    subscribedSuccess: "🎉 Thank you for subscribing! We will contact you soon.",
    whatsappTitle: "Connect on WhatsApp",
    whatsappDesc: "Want to receive the latest news first on your phone? Click the link below to join our channel now.",
    whatsappButton: "Join WhatsApp Group",

    aboutDesc: "Abua Hak NEWS (Our Right News) is a leading and most unbiased digital news destination for Jharkhand and India. We are committed to giving a special place in the mainstream to the tribal history, local culture, vibrant politics, and grassroots voices of Jharkhand.",
    categoriesLabel: "Categories",
    guidelinesLabel: "Guidelines",
    privacyPolicy: "Privacy Policy",
    editorLogin: "Editor Login",
    officeHQTitle: "Headquarters (Ranchi H.Q.)",
    officeHQAddr: "Abua Hak Media Club, Circular Road, Lalpur, Ranchi - 834001, Jharkhand.",
    footerRights: "© 2026 Abua Hak NEWS Portal. All Rights Reserved. All news content courtesy of PTI News Agency and independent correspondents.",
    footerSlogan: "The Unbiased Voice of Jharkhand's Self-Respect",

    filterActive: "Filtered Result",
    filterLabel: "Filter Result",
    filterCategory: "Category",
    filterSearch: "Search Results",
    filterLive: "Live News Bulletin",
    clearFilter: "Clear Filters",
    noArticles: "No news articles are available for this request.",
    backToHome: "Back to Home",
    featuredVisualNews: "Featured Visual News",
    breakingLabel: "BREAKING NEWS",
    readMore: "Read Full Story",
    latestNewsBulletin: "Latest News Bulletin",
    relatedNews: "Related News",
    moreInfo: "Get More Info",

    backButton: "Back to Home",
    authorSubtitle: "Editor, Abua Hak Bureau",
    viewsUnit: "views",
    shareTitle: "Share this",
    whatsappShareBtn: "WhatsApp",
    copyLinkTooltip: "Copy link",
    photoSource: "Source: PTI Independent Photojournalist Network | All Rights Reserved.",
    readersOpinion: "Readers' Opinion",
    writeOpinion: "Share Your Opinion",
    opinionSuccess: "🎉 Your opinion has been submitted successfully!",
    yourName: "Your Full Name *",
    nameExample: "e.g., Ramesh Kumar Sahu",
    yourOpinion: "Your Opinion or Message *",
    opinionPlaceholder: "Do you agree with this news? Enter your comment here...",
    addOpinionBtn: "Post Opinion",
    noComments: "There are no comments on this story yet. Be the first to express your opinion!",
    firstCommentInvite: "Be the first to share your opinion!",
    commentAuthorPrefix: "Reader",

    aboutPageTitle: "About Us (Abua Hak NEWS)",
    aboutPageSubtitle: "Leading Hindi news publisher dedicated to the self-respect, public issues, and cultural-historical values of Jharkhand.",
    aboutPageVibe: "Committed to bringing the local voice to global recognition.",
    aboutStoryTitle: "Our Story and Commitment",
    aboutStoryPara1: "'Abua Hak NEWS' was established with the goal of unbiased, courageous, and transparent journalism. The word 'Abua' is inspired by the immortal slogan of Jharkhand's great revolutionary Birsa Munda, 'Abua Dishum Abua Raj' (Our country, our rule). It literally translates to - 'Our Right News'.",
    aboutStoryPara2: "In today's digital era where information is abundant, local issues, forest-and-land concerns, and grassroots voices from margins often fade away from mainstream media. We are committed to bridging this gap and vocalizing the hopes, aspirations, and struggles of Jharkhand's 35 million citizens.",
    aboutStoryPara3: "Our headquarters is situated in Ranchi, Jharkhand, and with a robust network of correspondents spread across remote rural areas in all 24 districts of the state, we bring you fast and 100% authentic news.",
    pillar1Title: "Unbiasedness",
    pillar1Desc: "We work independently of any political party, pressure group, or corporate house.",
    pillar2Title: "Truthfulness",
    pillar2Desc: "Every news piece is thoroughly verified before being delivered to you; strictly distant from sensationalism.",
    pillar3Title: "Self-Respect",
    pillar3Desc: "Providing a dedicated platform to Jharkhandi art, Sohrai painting, regional languages, and folk culture.",

    contactPageTitle: "Contact Us",
    contactPageSubtitle: "Have a breaking news tip? Or feedback about advertisements? Write to us now.",
    contactOfficeTitle: "Post (Office HQ)",
    contactOfficeVal: "Circular Road, Lalpur, Ranchi - 834001, Jharkhand.",
    contactEmailTitle: "Email Address",
    contactEmailVal: "contact@abuahaknews.com",
    contactPhoneTitle: "Phone Line",
    contactPhoneVal: "+91 651-25X-XXXX",
    contactFormTitle: "Write to Desk",
    contactFormSuccess: "Your message has been successfully sent to our desk!",
    contactFormSuccessDesc: "The editor-in-charge will contact you at your email address within 24 hours.",
    contactFormName: "Your Name *",
    contactFormEmail: "Email Address *",
    contactFormPhone: "Mobile Number",
    contactFormCategory: "Category",
    contactFormMessage: "Your Message or Links *",
    contactFormMessagePlaceholder: "Provide all details of your report or suggestion here...",
    contactFormSubmit: "Send Message",
    contactFormOpt1: "Feedback or Suggestions",
    contactFormOpt2: "News tip / Input",
    contactFormOpt3: "Advertisement inquiries",
    contactFormOpt4: "Report error in article",

    privacyPageTitle: "Privacy Policy",
    privacyPageSubtitle: "Last updated: June 5, 2026 | Abua Hak NEWS Digital Safety Standards",
    privacySec1Title: "1. Data Collection and Security",
    privacySec1Para1: "Abua Hak NEWS fully respects your privacy. We collect only the essential basic data required to provide smooth services (such as newsletter subscriptions, comments, and contact forms).",
    privacySec1Para2: "We never share any of your sensitive personal data with third parties or advertising distributors. All collected data is encrypted and securely stored on our servers.",
    privacySec2Title: "2. Cookies Usage",
    privacySec2Para: "We use standard browser cookies to save your site preferences, like dark mode, search history, and language preference. You can disable cookies at any time through your browser settings.",
    privacySec3Title: "3. Editorial Correction Policies",
    privacySec3Para: "You can reach out to our editorial desk anytime via our contact form to suggest edits or corrections. Our editorial team operates in line with the Press Council standards to quickly correct errors."
  }
};

interface TranslatedArticle {
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
}

export const articleTranslations: Record<string, TranslatedArticle> = {
  "art-1": {
    title: "Global Recognition for Jharkhand's Sohrai and Kohbar Art; Remarkable Surge in Demand Abroad",
    summary: "Jharkhand's traditional tribal art forms, Sohrai and Kohbar from Hazaribagh and Ranchi, are witnessing heavy demand overseas after securing GI tags.",
    content: "The signature tribal culture of Jharkhand, 'Sohrai and Kohbar' art, is no longer confined to the mud walls of village homes; it is leaving an indelible mark on the international stage. Following the receipt of the Geographical Indication (GI Tag) for this traditional heritage, its global demand has seen an unprecedented rise.\n\nSpecial exhibitions of these paintings are currently being hosted in art galleries across Germany, France, the USA, and the UK. With the support of local self-help groups and JSLPS, hundreds of women artists have gained direct gainful employment. The state government is now planning to set up special overseas marketing centers to further promote this unique artform. Artists state that they are finally receiving the true value of their labor and international acclaim, which will inspire future generations to conserve this rich heritage.",
    category: "Jharkhand",
    author: "Amit Kumar Munda"
  },
  "art-2": {
    title: "CM's Major Announcement: 75% Reservation for Jharkhand Youth in Private Sector Jobs",
    summary: "Taking a major decision in the interest of local youth, the state government has tightened regulations to ensure 75% local recruitment in private enterprises.",
    content: "Giving a major boost to the state's youth, the Jharkhand government has strictly ordered the enforcement of the 75% reservation scheme for local candidates in private sector companies. Under this directive, positions with a monthly salary of up to ₹40,000 will be reserved exclusively for regional residents.\n\nThe Chief Minister, during a review session of the Labor Department, directed that private registrations and recruitment processes be monitored stringently at all district offices. Heavy penalties are prescribed for enterprises defying this rule. This policy is regarded as a milestone in promoting regional employment. Special registration desks are being established in employment offices to provide the local database of candidates directly to private firms.",
    category: "Politics",
    author: "Rajeev Ranjan Mahto"
  },
  "art-3": {
    title: "India Advancing Towards Becoming the World's Third Largest Economy, Strong Growth Bounce",
    summary: "According to latest economic statistics, India's GDP development rate reached 7.2% in the first quarter of the current fiscal, emerging as the fastest globally.",
    content: "Defying the global economic slowdown and geopolitical uncertainties, the Indian economy has once again registered stellar performance. According to the latest official statistics, India's Gross Domestic Product (GDP) growth rate reached a strong 7.2% in the current quarter, propelled by robust recoveries in manufacturing and services.\n\nThe International Monetary Fund (IMF) and the World Bank have commended India's growth trajectory, projecting that within the next three years, India will overtake Germany and Japan to become the world's third-largest economy. The expansion of digital infrastructure, recovery in rural demand, and sturdy export policies have fueled this growth. Increasing consumer demand in the domestic market alongside the government's sharp focus on infrastructure projects remains the cornerstone of this expansion.",
    category: "India",
    author: "R. K. Sharma"
  },
  "art-4": {
    title: "Jharkhand's Star Archer Deepika Kumari Wins Archery World Cup Gold, Proud Moment for the Nation",
    summary: "Senior archer Deepika Kumari from Ranchi secured a thrilling victory in the women's individual recurve final tournament.",
    content: "The pride of Indian archery and Jharkhand's daughter, Deepika Kumari, has once again raised the tricolor on the international podium. In a high-stakes match in the women's individual recurve category at Stage-3 of the Archery World Cup, she defeated her Chinese rival 6-2 to clinch the coveted gold medal.\n\nWith this magnificent win, she has made a powerful jump toward the top spot of the world rankings. Deepika attributed her success to intense hard work, elite coaching at the Ranchi Tata Academy, and the sustained support of her family. Congratulating Deepika Kumari, the Chief Minister pledged cash incentives and further development of modern sports infrastructure in the state. This victory has immensely catalyzed the morale of young archers and sportspersons across the region.",
    category: "Sports",
    author: "Neeraj Shahdeo"
  },
  "art-5": {
    title: "Climate Summit: India Presents Global Zero-Carbon Emission Roadmap to the World",
    summary: "At the United Nations climate conference, India presented its revolutionary targets and commitments in solar and hydrogen energy sectors.",
    content: "At the global Climate Summit, India announced its most ambitious environmental action plan to date. Addressing the global assembly, the Environment Minister stated that India is steadily marching toward achieving its net-zero carbon emission target ahead of its scheduled 2070 horizon.\n\nTo achieve this, India has committed to doubling its solar power grid capacity and quadrupling the scope of the National Green Hydrogen Mission. Various developed nations have lauded India's stewardship. India emphasized that to transition rapidly toward renewable energy, developed nations must facilitate smooth technology transfers at subsidized rates and provide dedicated climate financing to developing countries.",
    category: "World",
    author: "Vijay Prakash"
  },
  "art-6": {
    title: "ISRO and Google Satellite Cooperation: A New Frontier in Precision Weather and Agriculture Predictive Analysis",
    summary: "Indian Space Research Organisation and tech giant Google are building advanced sensor satellites to provide real-time updates to farmers.",
    content: "Leaping toward a bright future for Indian agriculture, ISRO is now developing new AI-powered remote sensing satellites in collaboration with Google. This strategic technical partnership primarily aims to monitor soil moisture, crop health, and real-time micro-level weather fluctuations.\n\nLeveraging this system, millions of farmers nationwide will receive accurate alerts via a mobile app 48 hours in advance about localized weather anomalies, potential pest infestations, and ideal harvesting patterns. The initial phases of this project are being deployed in monsoon-dependent states like Jharkhand and Bihar to circumvent severe crop damages caused by droughts or flash floods. Tech experts highlight this as one of the most practical integrations of space science and artificial intelligence in India.",
    category: "Technology",
    author: "Saurabh Choudhary"
  },
  "art-7": {
    title: "Jharkhand Solar Energy Program: Big Subsidies announced for solar panels and free LEDs",
    summary: "Jharkhand Department of Energy has released orders offering up to 90% subsidy for solar installations to promote deep rural electrification.",
    content: "Committed to illuminating rural Jharkhand, the Energy Development Corporation launched a historic Solar Grid Initiative. Eligible low-income households in remote rural and mountainous regions will receive up to a 90% government subsidy to set up solar rooftop panels.\n\nAdditionally, every beneficiary household will receive two high-efficiency LED bulbs and a portable solar charger free of cost. Addressing a press conference in Ranchi, officials leading the program stated that the primary objective is to supply uninterrupted power to inaccessible villages where traditional grid transmission is difficult to establish. This will boost local cottage industries and children's education.",
    category: "Jobs",
    author: "Amit Kumar Munda"
  },
  "art-8": {
    title: "Seven-Day 'Jharkhand regional Art & Tribal Theatre Festival' to Commence in Ranchi",
    summary: "Morhabadi Ground, Ranchi will host the state's largest cultural rendezvous next week, bringing prominent local artists together.",
    content: "To give a grand stage to Jharkhand's traditional folk dances, music, and theater, the Department of Art and Culture is hosting a magnificent 7-day festival at Morhabadi Ground, Ranchi. The event will showcase theatrical plays in Santhali, Mundari, Ho, Kurukh, Khortha, and Nagpuri languages.\n\nFurthermore, outstanding folk artists from across the state will be honored, and a local food festival named 'Hawa-Haq Kitchen' will be a major attraction. Organizers announced that evening performances of Paika, Chhau, and Domkach dances will take place daily. The festival is designed to connect urban youth with the rich cultural roots of the state and expand the range of Jharkhandi arts. Entry has been kept completely free for all.",
    category: "Entertainment",
    author: "Seema Hansda"
  },
  "art-9": {
    title: "CBSE Revamps Syllabus Pattern, Announces Double Flexible Semester System Policy",
    summary: "The Central Board of Secondary Education has decided to split evaluations into two terms to boost mental wellness and academic focus.",
    content: "The Central Board of Secondary Education (CBSE) has announced a historical shift in the examination structure under the National Education Policy 2020. The final examinations for classes 10th and 12th will now be split into two semester-style terms instead of a single, stress-ridden annual exam.\n\nThis 'flexible semester' system will relieve students from the immense stress of memorizing many subjects at once. Modern grading criteria will afford equal weight to practical assignments, creative projects, and class interactions. The Board noted that this will cultivate analytical thinking rather than rote memorization. Educators and parents across the country have warmly welcomed this progressive reform.",
    category: "Education",
    author: "S. K. Verma"
  }
};

export const getTranslatedCategory = (category: string, lang: "hi" | "en"): string => {
  const map: Record<string, Record<"hi" | "en", string>> = {
    "jharkhand": { hi: "झारखंड", en: "Jharkhand" },
    "india": { hi: "देश", en: "National" },
    "politics": { hi: "राजनीति", en: "Politics" },
    "sports": { hi: "खेल", en: "Sports" },
    "entertainment": { hi: "मनोरंजन", en: "Entertainment" },
    "technology": { hi: "टेक", en: "Tech" },
    "education": { hi: "शिक्षा", en: "Education" },
    "jobs": { hi: "नौकरियां", en: "Jobs" },
    "world": { hi: "देश-विदेश", en: "World" },
  };
  const key = category.toLowerCase();
  if (map[key]) {
    return map[key][lang];
  }
  return category;
};

export const translateArticle = (art: any, lang: "hi" | "en") => {
  if (lang === "hi") return art;
  const translation = articleTranslations[art.id];
  if (translation) {
    return {
      ...art,
      title: translation.title,
      summary: translation.summary,
      content: translation.content,
      category: translation.category,
      author: translation.author,
    };
  }
  // Default fallback for user created articles: we translate category dynamically
  return {
    ...art,
    category: getTranslatedCategory(art.category, "en")
  };
};
