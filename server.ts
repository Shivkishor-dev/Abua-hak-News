import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { NewsArticle, BreakingNews, Advertisement, Comment } from "./src/types";

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const SESSION_SECRET = "abua-hak-news-2026-signing-key";

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Seed Data (Professional Hindi Content representing local, national, global, and multiple categories)
const INITIAL_ARTICLES: NewsArticle[] = [
  {
    id: "art-1",
    title: "झारखंड की सोहराय और कोहबर कला को वैश्विक पहचान; विदेशों में बढ़ी शानदार मांग",
    slug: "sohrai-kohbar-art-global-recognition",
    summary: "झारखंड के हज़ारीबाग और रांची क्षेत्रों की पारंपरिक आदिवासी कला सोहराय और कोहबर को जीआई (GI) टैग मिलने के बाद विदेशों में भी भारी मांग मिल रही है।",
    content: "झारखंड की समृद्ध आदिवासी संस्कृति की पहचान 'सोहराय और कोहबर' कला अब केवल मिट्टी के घरों की दीवारों तक सीमित नहीं है, बल्कि यह अंतरराष्ट्रीय फलक पर अपनी अमिट छाप छोड़ रही है। इस पारंपरिक कला को भौगोलिक संकेतक (GI Tag) मिलने के बाद से इसकी वैश्विक मांग में अप्रत्याशित वृद्धि हुई है।\n\nविशेष रूप से जर्मनी, फ्रांस, अमेरिका और ब्रिटेन के कला दीर्घाओं में इन चित्रों की विशेष प्रदर्शनियां आयोजित की जा रही हैं। स्थानीय स्वयं सहायता समूहों और जेएसएलपीएस (JSLPS) की मदद से सैकड़ों महिला कलाकारों को सीधे तौर पर रोजगार मिला है। राज्य सरकार अब इस अनूठी कला को और बढ़ावा देने के लिए विदेशों में विशेष विपणन केंद्र स्थापित करने की योजना बना रही है। कलाकारों का कहना है कि अब उन्हें अपनी मेहनत का सही मूल्य और अंतरराष्ट्रीय स्तर पर सम्मान मिल रहा है, जो उनकी आने वाली पीढ़ियों के लिए इस विरासत को सहेजने की प्रेरणा बनेगा।",
    category: "Jharkhand",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
    author: "अमित कुमार मुंडा",
    createdAt: "2026-06-05T10:00:00Z",
    views: 1250,
    isBreaking: false,
    comments: [
      { id: "c-1", name: "सुनील सोरेन", text: "यह हमारे झारखंड के लिए बेहद गर्व की बात है। सोहराय चित्रकला हमारी धरोहर है।", createdAt: "2026-06-05T11:15:00Z" }
    ],
    status: "published"
  },
  {
    id: "art-2",
    title: "सीएम का बड़ा एलान: झारखंड के युवाओं को निजी क्षेत्र की नौकरियों में मिलेगा 75% आरक्षण",
    slug: "jharkhand-govt-75-percent-private-job-reservation",
    summary: "राज्य सरकार ने स्थानीय युवाओं के हित में एक बड़ा फैसला लेते हुए निजी उद्योगों में स्थानीय लोगों के लिए 75 प्रतिशत नौकरी सुनिश्चित करने के नियम को कड़ा कर दिया है।",
    content: "झारखंड सरकार ने राज्य के युवाओं को बड़ी सौगात देते हुए निजी क्षेत्र की कंपनियों में स्थानीय उम्मीदवारों के लिए 75 प्रतिशत आरक्षण की योजना को सख्ती से लागू करने का निर्देश दिया है। इसके तहत ₹40,000 तक के मासिक वेतन वाले पदों पर केवल झारखंड के मूल निवासियों को ही नियुक्त किया जाएगा।\n\nमुख्यमंत्री ने श्रम विभाग की समीक्षा बैठक के दौरान निर्देश दिया कि सभी जिला कार्यालयों में निजी कंपनियों के पंजीकरण और उनकी भर्ती प्रक्रियाओं की सघन निगरानी की जाए। जो कंपनियां इस नियम की अनदेखी करेंगी, उन पर भारी जुर्माने का प्रावधान किया गया है। युवाओं में स्वरोजगार और रोजगार की संभावनाओं को बढ़ावा देने की दिशा में इसे मील का पत्थर माना जा रहा है। रोजगार कार्यालयों में अब इसके तहत विशेष पंजीकरण काउंटर भी खोले जा रहे हैं ताकि स्थानीय युवाओं का डेटाबेस निजी कंपनियों को आसानी से उपलब्ध कराया जा सके।",
    category: "Politics",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=800&auto=format&fit=crop",
    author: "राजीव रंजन महतो",
    createdAt: "2026-06-05T09:30:00Z",
    views: 3120,
    isBreaking: true,
    comments: [
      { id: "c-2", name: "अनिल कुजूर", text: "क्या युवाओं को इसका लाभ समय पर मिल पाएगा? जमीन पर कड़ा कार्यान्वयन जरूरी है।", createdAt: "2026-06-05T10:45:00Z" }
    ],
    status: "published"
  },
  {
    id: "art-3",
    title: "भारत बना विश्व की तीसरी सबसे बड़ी अर्थव्यवस्था की ओर अग्रसर, विकास दर में भारी उछाल",
    slug: "india-economy-third-largest",
    summary: "ताजा जारी आर्थिक आंकड़ों के अनुसार चालू वित्त वर्ष की पहली तिमाही में भारत की जीडीपी विकास दर 7.2% रही, जो दुनिया में सबसे तेज है।",
    content: "वैश्विक आर्थिक मंदी और अनिश्चितताओं के बीच भारतीय अर्थव्यवस्था ने एक बार फिर शानदार प्रदर्शन किया है। सरकार द्वारा जारी नवीनतम आंकड़ों के अनुसार, विनिर्माण (manufacturing) और सेवा क्षेत्र में मजबूत सुधार के चलते चालू तिमाही में भारत की सकल घरेलू उत्पाद (GDP) विकास दर 7.2% दर्ज की गई है।\n\nअंतरराष्ट्रीय मुद्रा कोष (IMF) और विश्व बैंक ने भारत की विकास यात्रा की सराहना करते हुए कहा है कि अगले तीन वर्षों के भीतर भारत जर्मनी और जापान को पीछे छोड़कर विश्व की तीसरी सबसे बड़ी अर्थव्यवस्था बन जाएगा। डिजिटल बुनियादी ढांचे के विस्तार, ग्रामीण मांग में सुधार और मजबूत निर्यात नीतियों ने इस विकास को गति दी है। घरेलू बाजार में बढ़ती उपभोक्ता मांग और बुनियादी ढांचा परियोजनाओं पर सरकार का ध्यान इस वृद्धि का मुख्य आधार साबित हुआ है।",
    category: "India",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800&auto=format&fit=crop",
    author: "आर. के. शर्मा",
    createdAt: "2026-06-04T15:20:00Z",
    views: 1890,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-4",
    title: "झारखंड की स्टार तीरंदाज दीपिका कुमारी ने विश्व कप में फिर जीता स्वर्ण पदक, देश किया गौरवान्वित",
    slug: "deepika-kumari-archery-world-cup-gold",
    summary: "रांची की रहने वाली अनुभवी तीरंदाज दीपिका कुमारी ने महिला व्यक्तिगत रिकर्व स्पर्धा के रोमांचक फाइनल में जीत दर्ज की।",
    content: "भारतीय तीरंदाजी की पहचान और झारखंड की बेटी दीपिका कुमारी ने एक बार फिर अंतरराष्ट्रीय मंच पर तिरंगा लहराया है। तीरंदाजी विश्व कप के स्टेज-3 में महिला एकल रिकर्व वर्ग के कड़े मुकाबले में उन्होंने चीनी प्रतिद्वंद्वी को 6-2 से हराकर स्वर्ण पदक अपने नाम किया।\n\nइस शानदार जीत के साथ उन्होंने विश्व रैंकिंग में शीर्ष स्थान की ओर मजबूत कदम बढ़ाया है। दीपिका ने अपनी जीत का श्रेय कड़ी मेहनत, रांची स्थित टाटा एकेडमी के प्रशिक्षण और अपने परिवार के लगातार सहयोग को दिया। मुख्यमंत्री ने दीपिका कुमारी को बधाई देते हुए राज्य सरकार की ओर से नकद प्रोत्साहन राशि और खेल बुनियादी ढांचे के और विकास का वादा किया है। इस जीत से राज्य के अन्य युवा तीरंदाजों और खिलाड़ियों का मनोबल भी काफी बढ़ा है।",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=800&auto=format&fit=crop",
    author: "नीरज शाहदेव",
    createdAt: "2026-06-04T12:00:00Z",
    views: 2450,
    isBreaking: false,
    comments: [
      { id: "c-3", name: "पूजा उरांव", text: "हमारी शेरनी! दीपिका ने हर बार खुद को साबित किया है। ढेरों शुभकामनाएं!", createdAt: "2026-06-04T14:10:00Z" }
    ],
    status: "published"
  },
  {
    id: "art-5",
    title: "जलवायु शिखर सम्मेलन: भारत ने शून्य-कार्बन उत्सर्जन के लिए रखा दुनिया के सामने महा-रोडमैप",
    slug: "cop-climate-summit-india-roadmap",
    summary: "संयुक्त राष्ट्र जलवायु सम्मेलन में भारत ने सौर और हाइड्रोजन ऊर्जा के क्षेत्र में अपने क्रांतिकारी लक्ष्यों को प्रस्तुत किया है।",
    content: "वैश्विक जलवायु शिखर सम्मेलन में भारत ने पर्यावरण संरक्षण की दिशा में अपनी अब तक की सबसे महत्वाकांक्षी कार्ययोजना की घोषणा की है। पर्यावरण मंत्री ने वैश्विक मंच पर बात रखते हुए कहा कि भारत साल 2070 तक शुद्ध शून्य कार्बन उत्सर्जन के लक्ष्य को समय से पहले हासिल करने की दिशा में बढ़ रहा है।\n\nइसके लिए भारत ने सौर ऊर्जा ग्रिड को दोगुना करने और हरित राष्ट्रीय हाइड्रोजन मिशन का दायरा चौगुना करने की प्रतिबद्धता जताई है। विभिन्न विकसित देशों ने भारत की इस अगुवाई की सराहना की है। भारत ने जोर देकर कहा कि नवीकरणीय ऊर्जा (renewable energy) स्रोतों की ओर तेजी से बढ़ने के लिए विकसित राष्ट्रों को विकासशील देशों को रियायती दरों पर तकनीक स्थानांतरित और फंड उपलब्ध कराना होगा।",
    category: "World",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    author: "विजय प्रकाश",
    createdAt: "2026-06-03T08:00:00Z",
    views: 940,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-6",
    title: "इसरो और गूगल का नया उपग्रह मिशन: सटीक मौसमी कृषि भविष्यवाणी में होगी नई क्रांति",
    slug: "google-isro-weather-satellite",
    summary: "भारतीय अंतरिक्ष अनुसंधान संगठन और टेक दिग्गज गूगल मिलकर एडवांस्ड सेंसर लैस सैटेलाइट पर काम कर रहे हैं, जिससे किसानों को मिलेगी सटीक जानकारी।",
    content: "भारतीय कृषि के सुनहरे भविष्य की ओर कदम बढ़ाते हुए इसरो (ISRO) अब गूगल के साथ मिलकर नए एआई-संचालित (AI-powered) रिमोट सेंसिंग उपग्रहों का विकास कर रहा है। यह तकनीकी गठजोड़ मुख्य रूप से मिट्टी की नमी, फसल स्वास्थ्य और सूक्ष्म स्तर पर तात्कालिक मौसमी बदलावों की निगरानी करेगा।\n\nइस तकनीक की बदौलत देश के करोड़ों किसानों को मोबाइल ऐप के जरिए 48 घंटे पहले ही अपने खेत के विशेष मौसम, कीटों के संक्रमण की आशंका और फसल काटने के अनुकूल समय की सटीक चेतावनी मिल जाएगी। प्रोजेक्ट के शुरुआती चरण को पहले झारखंड और बिहार जैसे मानसून-निर्भर राज्यों में लागू किया जा रहा है, जिससे सूखे या अचानक बाढ़ से होने वाली फसल की बर्बादी को रोका जा सके। तकनीक विशेषज्ञों के अनुसार, यह अंतरिक्ष विज्ञान और कृत्रिम बुद्धिमत्ता के तालमेल का भारत में अब तक का सबसे उपयोगी उदाहरण साबित होने जा रहा है।",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    author: "सौरभ चौधरी",
    createdAt: "2026-06-02T11:45:00Z",
    views: 1560,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-7",
    title: "झारखंड सौर ऊर्जा योजना: मुफ्त सरकारी एलईडी लाइट और सौर पैनल सब्सिडी पर बड़ी घोषणा",
    slug: "solar-scheme-jharkhand-subsidy",
    summary: "झारखंड बिजली विभाग ने ग्रामीण इलाकों के सघन विद्युतीकरण के लिए सौर योजना के तहत 90% तक की भारी सब्सिडी देने का नया आदेश जारी किया है।",
    content: "ग्रामीण झारखंड को रोशन करने के संकल्प के साथ ऊर्जा विकास निगम ने एक ऐतिहासिक सोलर ग्रिड योजना की शुरुआत की है। इसके तहत दूरदराज के गांवों और पहाड़ी क्षेत्रों में स्थित घरों में सोलर रूफटॉप पैनल लगाने के लिए गरीब परिवारों को 90 प्रतिशत तक की सरकारी सब्सिडी दी जाएगी।\n\nसाथ ही, हर पात्र ग्रामीण परिवार को योजना के तहत दो उच्च दक्षता वाले एलईडी बल्ब और सुरक्षित सौर चार्जर बिल्कुल मुफ्त प्रदान किए जाएंगे। रांची में आयोजित एक प्रेस कॉन्फ्रेंस में योजना का प्रभार संभाल रहे अधिकारियों ने बताया कि इस कदम का मुख्य उद्देश्य उन दुर्गम गांवों में निर्बाध बिजली देना है जहां पारंपरिक बिजली के पोल पहुंचाना मुश्किल है। इससे बच्चों की पढ़ाई और स्थानीय कुटीर उद्योगों को नई गति मिलेगी।",
    category: "Jobs",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    author: "अमित कुमार मुंडा",
    createdAt: "2026-06-01T14:15:00Z",
    views: 1120,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-8",
    title: "रांची में सजने जा रहा सात दिवसीय 'झारखंड क्षेत्रीय कला एवं आदिवासी रंगमंच महोत्सव'",
    slug: "ranchi-regional-cinema-art-festival",
    summary: "रांची के मोरहाबादी मैदान में आगामी सप्ताह से राज्य के सबसे बड़े सांस्कृतिक उत्सव का आयोजन होगा, जिसमें जुटेंगे नामचीन कलाकार।",
    content: "झारखंड के पारंपरिक लोक नृत्य, संगीत और रंगमंच को नया मंच देने के लिए कला एवं संस्कृति विभाग रांची के मोरहाबादी मैदान में भव्य सात दिवसीय महोत्सव का आयोजन कर रहा है। इसमें संथाली, मुंडारी, हो, कुड़ुख, खोरठा, और नागपुरी नाटकों का मंचन किया जाएगा।\n\nइसके अलावा राज्य भर के उत्कृष्ट लोक कलाकारों को सम्मानित किया जाएगा और स्थानीय व्यंजनों का उत्सव 'हवा-हक रसोई' भी इस आयोजन का मुख्य आकर्षण होगा। आयोजकों ने बताया कि प्रतिदिन शाम को पाइका, छऊ और डोमकच नृत्य की प्रस्तुतियां होंगी। इस महोत्सव का उद्देश्य राज्य की समृद्ध सांस्कृतिक जड़ों से शहरी युवाओं को जोड़ना और झारखंडी संस्कृति का विस्तार करना है। प्रवेश सभी के लिए पूरी तरह निशुल्क रखा गया है।",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop",
    author: "सीमा हांसदा",
    createdAt: "2026-05-31T16:00:00Z",
    views: 1350,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-9",
    title: "सीबीएसई ने परीक्षा प्रणाली में किया बड़ा बदलाव, नई 'फ्लेक्सिबल सेमेस्टर' नीति घोषित",
    slug: "cbse-grading-system-new-update",
    summary: "केंद्रीय माध्यमिक शिक्षा बोर्ड ने स्कूली छात्रों के मानसिक स्वास्थ्य और शैक्षणिक प्रदर्शन को बेहतर बनाने के लिए दो चरणों में परीक्षा लेने का निर्णय लिया है।",
    content: "केंद्रीय माध्यमिक शिक्षा बोर्ड (CBSE) ने राष्ट्रीय शिक्षा नीति 2020 के तहत परीक्षाओं के ढांचे में एक ऐतिहासिक संशोधन किया है। अब 10वीं और 12वीं की अंतिम परीक्षाएं साल में केवल एक बार होने की बजाय दो सत्रों में विभाजित की जाएंगी।\n\nइस 'फ्लेक्सिबल सेमेस्टर' प्रणाली से छात्रों को एक बार में बहुत अधिक विषयों का रट्टा लगाने के तनाव से मुक्ति मिलेगी। मूल्यांकन के नए मानदंडों में प्रयोगात्मक कार्य, व्यावहारिक प्रोजेक्ट और कक्षा संवाद को भी समान महत्व दिया जाएगा। बोर्ड के अनुसार, इससे छात्रों की रचनात्मक सोच को बढ़ावा मिलेगा और वे पढ़ाई को बोझ समझने की बजाय उसे अधिक रुचि के साथ सीख सकेंगे। देश के विभिन्न शिक्षक संघों और अभिभावकों ने बोर्ड के इस प्रगतिशील कदम का तहे दिल से स्वागत किया है।",
    category: "Education",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800&auto=format&fit=crop",
    author: "सीमा हांसदा",
    createdAt: "2026-05-30T10:20:00Z",
    views: 1420,
    isBreaking: false,
    comments: [],
    status: "published"
  },
  {
    id: "art-10",
    title: "जेपीएससी (JPSC) ने राज्य प्रशासनिक सेवा के 800 से अधिक रिक्त पदों पर निकाली सीधी भर्ती",
    slug: "jpsc-800-recruitment-announcement",
    summary: "झारखंड लोक सेवा आयोग ने विभिन्न विभागों के लिए आवेदन आमंत्रित किए हैं; परीक्षा जुलाई के अंतिम सप्ताह में आयोजित की जाएगी।",
    content: "झारखंड में प्रशासनिक सेवा के क्षेत्र में करियर बनाने के इच्छुक युवाओं के लिए खुशखबरी है। झारखंड लोक सेवा आयोग (JPSC) ने रिकॉर्ड 800 से अधिक विभिन्न राजपत्रित (Gazetted) पदों के लिए भर्ती का आधिकारिक विज्ञापन जारी कर दिया है।\n\nइसके तहत प्रशासनिक सेवा, पुलिस सेवा, वित्त और सहकारिता सेवा में रिक्त पदों को भरा जाएगा। ऑनलाइन आवेदन की प्रक्रिया आगामी सप्ताह से प्रारंभ हो जाएगी। जेपीएससी अध्यक्ष ने आश्वासन दिया है कि परीक्षा प्रक्रिया को पूरी पारदर्शिता के साथ आयोजित किया जाएगा और समय सीमा के भीतर परिणाम घोषित कर नियुक्ति पत्र बांटे जाएंगे। परीक्षार्थियों की मदद के लिए आयोग ने विस्तृत पाठ्यक्रम (Syllabus) और एक हेल्पलाइन नंबर भी सक्रिय किया है।",
    category: "Jobs",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop",
    author: "राजीव रंजन महतो",
    createdAt: "2026-05-29T11:00:00Z",
    views: 4210,
    isBreaking: false,
    comments: [],
    status: "published"
  }
];

const INITIAL_BREAKING: BreakingNews[] = [
  { id: "b1", text: "रांची में तेज़ बारिश के बाद वज्रपात की चेतावनी; जिला प्रशासन ने जारी की गाइडलाइन और हेल्पलाइन जारी।", active: true, createdAt: "2026-06-05T16:45:00Z" },
  { id: "b2", text: "झारखंड बोर्ड मैट्रिक और इंटरमीडिएट परीक्षा के नतीजे कल दोपहर 2 बजे होंगे घोषित, वेबसाइट तैयार।", active: true, createdAt: "2026-06-05T16:30:00Z" },
  { id: "b3", text: "भारत ने फिर रचा इतिहास, स्पेस रिसर्च में सूर्य मिशन 'आदित्य-L1' के पेलोड ने रिकॉर्ड आंकड़े किए दर्ज।", active: true, createdAt: "2026-06-05T16:00:00Z" }
];

const INITIAL_ADS: Advertisement[] = [
  {
    id: "ad1",
    title: "अबुआ हक डिजिटल विज्ञापन बैनर",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    targetUrl: "#/contact",
    position: "top_banner",
    active: true
  },
  {
    id: "ad2",
    title: "झारखंड सौर ऊर्जा प्रोत्साहन अभियान",
    imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=500&auto=format&fit=crop",
    targetUrl: "#/article/solar-scheme-jharkhand-subsidy",
    position: "sidebar",
    active: true
  },
  {
    id: "ad3",
    title: "अबुआ कोचिंग स्कॉलरशिप - अभी रजिस्टर करें",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    targetUrl: "#/category/Education",
    position: "inline",
    active: true
  }
];

// Read operations
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    const defaultData = {
      articles: INITIAL_ARTICLES,
      breaking: INITIAL_BREAKING,
      ads: INITIAL_ADS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf8");
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading database file. Reverting to initial seed.", err);
    return {
      articles: INITIAL_ARTICLES,
      breaking: INITIAL_BREAKING,
      ads: INITIAL_ADS
    };
  }
}

// Write operations
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing database file", err);
  }
}

// Start database check on scale up
readDB();

// Ensure uploads directory exists and is statically served
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
app.use("/uploads", express.static(UPLOADS_DIR));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Token signature generation and validation helper functions
function generateToken(username: string): string {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours expiry
  const payload = { username: username.trim(), expiresAt };
  const payloadStr = JSON.stringify(payload);
  const signature = crypto.createHmac("sha256", SESSION_SECRET).update(payloadStr).digest("hex");
  return `${Buffer.from(payloadStr).toString("base64")}.${signature}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadBase64, signature] = parts;
  try {
    const payloadStr = Buffer.from(payloadBase64, "base64").toString("utf8");
    const expectedSignature = crypto.createHmac("sha256", SESSION_SECRET).update(payloadStr).digest("hex");
    if (signature !== expectedSignature) return false;
    const payload = JSON.parse(payloadStr);
    if (payload.expiresAt < Date.now()) return false;
    return (payload.username || "").trim().toLowerCase() === "jharkhand".toLowerCase();
  } catch {
    return false;
  }
}

// Middleware to authenticate Admin API requests
const authenticateAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "अनधिकृत: क्रेडेंशियल गायब हैं।" });
    return;
  }
  const token = authHeader.split(" ")[1];
  if (verifyToken(token)) {
    next();
  } else {
    res.status(403).json({ error: "अवैध या समय-सीमा समाप्त टोकन।" });
  }
};

// --- PUBLIC APIs ---

// JWT Admin Login (Admin Cred: Jharkhand / Jhar2000)
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const trimmedUsername = (username || "").trim();
  const trimmedPassword = (password || "").trim();
  
  if (trimmedUsername.toLowerCase() === "jharkhand".toLowerCase() && trimmedPassword === "Jhar2000") {
    const token = generateToken("Jharkhand");
    res.json({ success: true, token, user: { username: "Admin User", role: "admin" } });
  } else {
    res.status(401).json({ success: false, error: "अवैध यूज़रनेम या पासवर्ड।" });
  }
});

// GET all active breaking news
app.get("/api/breaking", (req, res) => {
  const db = readDB();
  const activeBreaking = db.breaking.filter((b: BreakingNews) => b.active);
  res.json(activeBreaking);
});

// GET all active ads
app.get("/api/ads", (req, res) => {
  const db = readDB();
  const activeAds = db.ads.filter((a: Advertisement) => a.active);
  res.json(activeAds);
});

// GET SEO Sitemap simulation API
app.get("/api/seo/sitemap", (req, res) => {
  const db = readDB();
  const urls = [
    { loc: "/", changefreq: "hourly", priority: "1.0" },
    { loc: "/#/about", changefreq: "weekly", priority: "0.5" },
    { loc: "/#/contact", changefreq: "weekly", priority: "0.5" },
    { loc: "/#/privacy", changefreq: "monthly", priority: "0.3" }
  ];
  db.articles.forEach((art: NewsArticle) => {
    if (art.status === "published") {
      urls.push({
        loc: `/#/article/${art.slug}`,
        changefreq: "daily",
        priority: "0.8"
      });
    }
  });

  res.header("Content-Type", "application/json");
  res.json({ sitemap: urls });
});

// GET all published news articles with category/search capabilities
app.get("/api/news", (req, res) => {
  const { category, search, count } = req.query;
  const db = readDB();
  let articles = db.articles.filter((art: NewsArticle) => art.status === "published");

  if (category) {
    articles = articles.filter(
      (art: NewsArticle) => art.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (search) {
    const q = String(search).toLowerCase();
    articles = articles.filter(
      (art: NewsArticle) =>
        art.title.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q)
    );
  }

  // Sort descending by date
  articles.sort((a: NewsArticle, b: NewsArticle) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (count) {
    articles = articles.slice(0, Number(count));
  }

  res.json(articles);
});

// GET a news article by slug (Increments view counts automatically)
app.get("/api/news/:slug", (req, res) => {
  const { slug } = req.params;
  const db = readDB();
  const index = db.articles.findIndex((art: NewsArticle) => art.slug === slug);

  if (index === -1) {
    res.status(404).json({ error: "लेख नहीं मिला" });
    return;
  }

  // Increment views
  db.articles[index].views = (db.articles[index].views || 0) + 1;
  writeDB(db);

  res.json(db.articles[index]);
});

// POST to add dynamic human comments targeting articles
app.post("/api/news/:slug/comments", (req, res) => {
  const { slug } = req.params;
  const { name, text } = req.body;

  if (!name || !text) {
    res.status(400).json({ error: "नाम और संदेश अनिवार्य हैं।" });
    return;
  }

  const db = readDB();
  const index = db.articles.findIndex((art: NewsArticle) => art.slug === slug);

  if (index === -1) {
    res.status(404).json({ error: "लेख नहीं मिला।" });
    return;
  }

  const newComment: Comment = {
    id: "c-" + Date.now(),
    name,
    text,
    createdAt: new Date().toISOString()
  };

  db.articles[index].comments = db.articles[index].comments || [];
  db.articles[index].comments.unshift(newComment);
  writeDB(db);

  res.status(201).json(newComment);
});


// --- ADMIN SECURE CRUD APIs ---

// Admin get analytics metrics
app.get("/api/admin/analytics", authenticateAdmin, (req, res) => {
  const db = readDB();
  let totalViews = 0;
  let totalComments = 0;
  const articlesByCategory: Record<string, number> = {};

  db.articles.forEach((art: NewsArticle) => {
    totalViews += art.views || 0;
    totalComments += (art.comments || []).length;
    articlesByCategory[art.category] = (articlesByCategory[art.category] || 0) + 1;
  });

  const sortedArticles = [...db.articles].sort((a, b) => b.views - a.views);
  const topArticles = sortedArticles.slice(0, 5).map(art => ({
    title: art.title,
    views: art.views,
    slug: art.slug
  }));

  res.json({
    totalViews,
    totalArticles: db.articles.length,
    totalComments,
    activeAdsCount: db.ads.filter((a: Advertisement) => a.active).length,
    articlesByCategory,
    topArticles
  });
});

// Admin upload high resolution visual assets dynamically
app.post("/api/admin/upload", authenticateAdmin, (req, res) => {
  const { fileName, fileType, base64Data } = req.body;
  if (!base64Data) {
    res.status(400).json({ error: "कोई फ़ाइल प्राप्त नहीं हुई।" });
    return;
  }

  try {
    let dataBuffer: Buffer;
    if (base64Data.includes(";base64,")) {
      const parts = base64Data.split(";base64,");
      dataBuffer = Buffer.from(parts[1], "base64");
    } else {
      dataBuffer = Buffer.from(base64Data, "base64");
    }

    const ext = fileName ? path.extname(fileName) : ".jpg";
    const uniqueFileName = `upload_${Date.now()}_${Math.floor(Math.random() * 10000)}${ext}`;
    const filePath = path.join(UPLOADS_DIR, uniqueFileName);

    fs.writeFileSync(filePath, dataBuffer);

    const fileUrl = `/uploads/${uniqueFileName}`;
    res.json({ success: true, url: fileUrl });
  } catch (err) {
    console.error("Error saving uploaded image file", err);
    res.status(500).json({ error: "फ़ाइल सहेजने में त्रुटि आई।" });
  }
});

// Admin list ALL articles (including drafts)
app.get("/api/admin/news", authenticateAdmin, (req, res) => {
  const db = readDB();
  const sorted = [...db.articles].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(sorted);
});

// Admin create a news article
app.post("/api/admin/news", authenticateAdmin, (req, res) => {
  const { title, summary, content, category, image, author, isBreaking, status } = req.body;

  if (!title || !content || !category) {
    res.status(400).json({ error: "शीर्षक, सामग्री और श्रेणी अनिवार्य हैं।" });
    return;
  }

  const db = readDB();
  // Create a clean Hindi-friendly alphanumeric slug
  let cleanSlug = title
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  
  if (!cleanSlug) {
    cleanSlug = "article-" + Math.floor(Math.random() * 100000);
  }

  // Ensure slug uniqueness
  let finalSlug = cleanSlug;
  let counter = 1;
  while (db.articles.some((art: NewsArticle) => art.slug === finalSlug)) {
    finalSlug = `${cleanSlug}-${counter}`;
    counter++;
  }

  const newArticle: NewsArticle = {
    id: "art-" + Date.now(),
    title,
    slug: finalSlug,
    summary: summary || title.slice(0, 100) + "...",
    content,
    category,
    image: image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop",
    author: author || "असाइन किया हुआ संपादक",
    createdAt: new Date().toISOString(),
    views: 0,
    isBreaking: !!isBreaking,
    comments: [],
    status: status === "draft" ? "draft" : "published"
  };

  db.articles.unshift(newArticle);
  writeDB(db);

  res.status(201).json(newArticle);
});

// Admin edit a news article
app.put("/api/admin/news/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { title, summary, content, category, image, author, isBreaking, status } = req.body;

  const db = readDB();
  const index = db.articles.findIndex((art: NewsArticle) => art.id === id);

  if (index === -1) {
    res.status(404).json({ error: "लेख नहीं मिला।" });
    return;
  }

  // Edit fields
  const original = db.articles[index];
  db.articles[index] = {
    ...original,
    title: title || original.title,
    summary: summary || original.summary,
    content: content || original.content,
    category: category || original.category,
    image: image || original.image,
    author: author || original.author,
    isBreaking: isBreaking !== undefined ? !!isBreaking : original.isBreaking,
    status: status || original.status
  };

  writeDB(db);
  res.json(db.articles[index]);
});

// Admin delete a news article
app.delete("/api/admin/news/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const initLength = db.articles.length;
  db.articles = db.articles.filter((art: NewsArticle) => art.id !== id);

  if (db.articles.length === initLength) {
    res.status(404).json({ error: "लेख नहीं मिला" });
    return;
  }

  writeDB(db);
  res.json({ success: true, message: "लेख सफलतापूर्वक हटा दिया गया है।" });
});

// Admin CRUD breaking news
app.get("/api/admin/breaking", authenticateAdmin, (req, res) => {
  const db = readDB();
  res.json(db.breaking);
});

app.post("/api/admin/breaking", authenticateAdmin, (req, res) => {
  const { text, active } = req.body;
  if (!text) {
    res.status(400).json({ error: "समाचार पाठ अनिवार्य है।" });
    return;
  }

  const db = readDB();
  const newItem: BreakingNews = {
    id: "b-" + Date.now(),
    text,
    active: active !== undefined ? !!active : true,
    createdAt: new Date().toISOString()
  };

  db.breaking.unshift(newItem);
  writeDB(db);
  res.status(201).json(newItem);
});

app.put("/api/admin/breaking/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { text, active } = req.body;

  const db = readDB();
  const index = db.breaking.findIndex((b: BreakingNews) => b.id === id);

  if (index === -1) {
    res.status(404).json({ error: "ब्रेकिंग न्यूज़ आइटम नहीं मिला।" });
    return;
  }

  db.breaking[index].text = text !== undefined ? text : db.breaking[index].text;
  db.breaking[index].active = active !== undefined ? !active : db.breaking[index].active;
  writeDB(db);

  res.json(db.breaking[index]);
});

app.delete("/api/admin/breaking/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const originalL = db.breaking.length;
  db.breaking = db.breaking.filter((b: BreakingNews) => b.id !== id);

  if (db.breaking.length === originalL) {
    res.status(404).json({ error: "ब्रेकिंग न्यूज़ आइटम नहीं मिला।" });
    return;
  }

  writeDB(db);
  res.json({ success: true, message: "ब्रेकिंग आइटम हटा दिया गया है।" });
});

// Admin CRUD advertisements
app.get("/api/admin/ads", authenticateAdmin, (req, res) => {
  const db = readDB();
  res.json(db.ads);
});

app.post("/api/admin/ads", authenticateAdmin, (req, res) => {
  const { title, imageUrl, targetUrl, position, active } = req.body;

  if (!title || !imageUrl) {
    res.status(400).json({ error: "विज्ञापन शीर्षक और चित्र यूआरएल आवश्यक हैं।" });
    return;
  }

  const db = readDB();
  const newAd: Advertisement = {
    id: "ad-" + Date.now(),
    title,
    imageUrl,
    targetUrl: targetUrl || "#",
    position: position || "sidebar",
    active: active !== undefined ? !!active : true
  };

  db.ads.push(newAd);
  writeDB(db);
  res.status(201).json(newAd);
});

app.put("/api/admin/ads/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { title, imageUrl, targetUrl, position, active } = req.body;

  const db = readDB();
  const index = db.ads.findIndex((a: Advertisement) => a.id === id);

  if (index === -1) {
    res.status(404).json({ error: "विज्ञापन नहीं मिला।" });
    return;
  }

  const orig = db.ads[index];
  db.ads[index] = {
    ...orig,
    title: title !== undefined ? title : orig.title,
    imageUrl: imageUrl !== undefined ? imageUrl : orig.imageUrl,
    targetUrl: targetUrl !== undefined ? targetUrl : orig.targetUrl,
    position: position !== undefined ? position : orig.position,
    active: active !== undefined ? !!active : orig.active
  };

  writeDB(db);
  res.json(db.ads[index]);
});

app.delete("/api/admin/ads/:id", authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const origLen = db.ads.length;
  db.ads = db.ads.filter((a: Advertisement) => a.id !== id);

  if (db.ads.length === origLen) {
    res.status(404).json({ error: "विज्ञापन नहीं मिला।" });
    return;
  }

  writeDB(db);
  res.json({ success: true, message: "विज्ञापन सफलतापूर्वक हटाया गया।" });
});

// Vite middleware development / Production handling
async function startServer() {
  const isProd = process.env.NODE_ENV === "production" || fs.existsSync(path.join(process.cwd(), "dist/index.html"));

  if (!isProd) {
    try {
      console.log("[ABUA HAK NEWS] Starting in dynamic Vite dev mode...");
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa"
      });
      app.use(vite.middlewares);
    } catch (err) {
      console.error("[ABUA HAK NEWS] Failed to start Vite dev server, falling back to static dist...", err);
      serveStaticProd();
    }
  } else {
    console.log("[ABUA HAK NEWS] Starting in production mode (serving dist)...");
    serveStaticProd();
  }

  function serveStaticProd() {
    let distPath = path.join(process.cwd(), "dist");
    
    if (typeof __dirname !== "undefined") {
      if (fs.existsSync(path.join(__dirname, "index.html"))) {
        distPath = __dirname;
      }
    }
    
    console.log(`[ABUA HAK NEWS] Serving static files from: ${distPath}`);
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Error: index.html not found on server.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ABUA HAK NEWS SERVER] Express server running on port ${PORT}`);
  });
}

startServer();
