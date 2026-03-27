/* ============================================
   JalSetu — Internationalization (i18n)
   Supports: English (en), Hindi (hi), Marathi (mr)
   ============================================ */

const translations = {
  en: {
    // Splash
    tagline: "Smart Water, Happy Farms",
    getStarted: "Get Started",

    // Language Screen
    chooseLang: "Choose Language",
    chooseLangSub: "Select your preferred language",
    continue: "Continue",

    // Crop Screen
    chooseCrop: "Select Your Crop",
    chooseCropSub: "What are you growing this season?",
    waterNeedHigh: "High water",
    waterNeedMedium: "Medium water",
    waterNeedLow: "Low water",

    // Crops
    rice: "Rice",
    wheat: "Wheat",
    sugarcane: "Sugarcane",
    cotton: "Cotton",
    millet: "Millet",
    soybean: "Soybean",
    corn: "Corn",
    vegetables: "Vegetables",

    // Upload Screen
    uploadTitle: "Analyze Your Soil",
    uploadSub: "Take a photo of your soil to check moisture",
    uploadText: "Tap to upload soil photo",
    uploadHint: "or drag and drop an image here",
    takePhoto: "📸 Take Photo",
    analyzing: "Analyzing soil...",
    locationLabel: "Your Location (for weather)",
    locationPlaceholder: "Enter city name...",
    detectLocation: "Auto-detect",
    analyzeBtn: "Analyze & Get Advice",

    // Results
    resultsTitle: "Your Irrigation Advice",
    soilCard: "Soil Condition",
    weatherCard: "Weather Data",
    decisionCard: "Recommendation",
    dry: "Dry",
    wet: "Moist",
    confidence: "Confidence",
    temperature: "Temperature",
    humidity: "Humidity",
    rainChance: "Rain Chance",
    windSpeed: "Wind",
    reasoning: "Why this advice?",
    checkAgain: "Check Again",
    share: "Share Result",

    // Decisions
    irrigateNow: "Irrigate Now!",
    waitDecision: "Wait & Watch",
    noIrrigate: "No Irrigation Needed",

    // Reasoning
    reasonDryNoRainHigh: "Your soil is dry and no rain is expected. Since {crop} needs a lot of water, irrigate immediately.",
    reasonDryNoRainLow: "Your soil is dry with no rain coming. Even though {crop} needs less water, irrigation is recommended.",
    reasonDryNoRainMedium: "Your soil is dry and no rain is forecasted. {crop} has moderate water needs — irrigate soon.",
    reasonDryRain: "Your soil is dry but rain is expected. Wait for the rain — it may give {crop} the water it needs.",
    reasonWetNoRainHigh: "Your soil is still moist but {crop} is a thirsty crop and no rain is expected. Monitor and water if soil dries.",
    reasonWetNoRainLow: "Soil has enough moisture and {crop} doesn't need much water. No irrigation needed right now.",
    reasonWetNoRainMedium: "Your soil is moist and {crop} has moderate needs. Wait and check again tomorrow.",
    reasonWetRain: "Your soil is moist and rain is on the way. Your {crop} is well taken care of — no need to irrigate.",

    // Back
    back: "Back",
  },

  hi: {
    // Splash
    tagline: "स्मार्ट पानी, खुशहाल खेती",
    getStarted: "शुरू करें",

    // Language Screen
    chooseLang: "भाषा चुनें",
    chooseLangSub: "अपनी पसंदीदा भाषा चुनें",
    continue: "आगे बढ़ें",

    // Crop Screen
    chooseCrop: "अपनी फसल चुनें",
    chooseCropSub: "इस मौसम में आप क्या उगा रहे हैं?",
    waterNeedHigh: "अधिक पानी",
    waterNeedMedium: "मध्यम पानी",
    waterNeedLow: "कम पानी",

    // Crops
    rice: "चावल",
    wheat: "गेहूँ",
    sugarcane: "गन्ना",
    cotton: "कपास",
    millet: "बाजरा",
    soybean: "सोयाबीन",
    corn: "मक्का",
    vegetables: "सब्ज़ियाँ",

    // Upload Screen
    uploadTitle: "मिट्टी की जाँच करें",
    uploadSub: "नमी जाँचने के लिए मिट्टी की फोटो लें",
    uploadText: "मिट्टी की फोटो अपलोड करें",
    uploadHint: "या यहाँ खींचकर छोड़ें",
    takePhoto: "📸 फोटो लें",
    analyzing: "मिट्टी की जाँच हो रही है...",
    locationLabel: "आपका स्थान (मौसम के लिए)",
    locationPlaceholder: "शहर का नाम दर्ज करें...",
    detectLocation: "स्वतः पता लगाएँ",
    analyzeBtn: "जाँच करें और सलाह पाएँ",

    // Results
    resultsTitle: "आपकी सिंचाई सलाह",
    soilCard: "मिट्टी की स्थिति",
    weatherCard: "मौसम की जानकारी",
    decisionCard: "सिफ़ारिश",
    dry: "सूखी",
    wet: "नम",
    confidence: "विश्वसनीयता",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    rainChance: "बारिश की संभावना",
    windSpeed: "हवा",
    reasoning: "यह सलाह क्यों?",
    checkAgain: "फिर से जाँचें",
    share: "शेयर करें",

    // Decisions
    irrigateNow: "अभी सिंचाई करें!",
    waitDecision: "रुकें और देखें",
    noIrrigate: "सिंचाई की ज़रूरत नहीं",

    // Reasoning
    reasonDryNoRainHigh: "आपकी मिट्टी सूखी है और बारिश की संभावना नहीं है। {crop} को बहुत पानी चाहिए, तुरंत सिंचाई करें।",
    reasonDryNoRainLow: "मिट्टी सूखी है और बारिश नहीं आ रही। {crop} को कम पानी चाहिए, फिर भी सिंचाई ज़रूरी है।",
    reasonDryNoRainMedium: "मिट्टी सूखी है और बारिश की उम्मीद नहीं। {crop} को मध्यम पानी चाहिए — जल्दी सिंचाई करें।",
    reasonDryRain: "मिट्टी सूखी है लेकिन बारिश आने वाली है। बारिश का इंतज़ार करें — {crop} को पानी मिल जाएगा।",
    reasonWetNoRainHigh: "मिट्टी नम है लेकिन {crop} को ज़्यादा पानी चाहिए और बारिश नहीं आ रही। नज़र रखें।",
    reasonWetNoRainLow: "मिट्टी में पर्याप्त नमी है और {crop} को कम पानी चाहिए। अभी सिंचाई की ज़रूरत नहीं।",
    reasonWetNoRainMedium: "मिट्टी नम है और {crop} की पानी की ज़रूरत मध्यम है। कल फिर जाँचें।",
    reasonWetRain: "मिट्टी नम है और बारिश भी आने वाली है। {crop} की देखभाल हो रही है — सिंचाई न करें।",

    back: "वापस",
  },

  mr: {
    // Splash
    tagline: "स्मार्ट पाणी, आनंदी शेती",
    getStarted: "सुरू करा",

    // Language Screen
    chooseLang: "भाषा निवडा",
    chooseLangSub: "तुमची आवडती भाषा निवडा",
    continue: "पुढे जा",

    // Crop Screen
    chooseCrop: "तुमचे पीक निवडा",
    chooseCropSub: "या हंगामात तुम्ही काय पिकवत आहात?",
    waterNeedHigh: "जास्त पाणी",
    waterNeedMedium: "मध्यम पाणी",
    waterNeedLow: "कमी पाणी",

    // Crops
    rice: "तांदूळ",
    wheat: "गहू",
    sugarcane: "ऊस",
    cotton: "कापूस",
    millet: "बाजरी",
    soybean: "सोयाबीन",
    corn: "मका",
    vegetables: "भाज्या",

    // Upload Screen
    uploadTitle: "तुमच्या मातीची तपासणी करा",
    uploadSub: "ओलावा तपासण्यासाठी मातीचा फोटो घ्या",
    uploadText: "मातीचा फोटो अपलोड करा",
    uploadHint: "किंवा येथे ड्रॅग करा",
    takePhoto: "📸 फोटो काढा",
    analyzing: "मातीची तपासणी होत आहे...",
    locationLabel: "तुमचे स्थान (हवामानासाठी)",
    locationPlaceholder: "शहराचे नाव टाका...",
    detectLocation: "स्वयं शोधा",
    analyzeBtn: "तपासा आणि सल्ला मिळवा",

    // Results
    resultsTitle: "तुमचा सिंचन सल्ला",
    soilCard: "मातीची स्थिती",
    weatherCard: "हवामान माहिती",
    decisionCard: "शिफारस",
    dry: "कोरडी",
    wet: "ओलसर",
    confidence: "विश्वासार्हता",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    rainChance: "पावसाची शक्यता",
    windSpeed: "वारा",
    reasoning: "हा सल्ला का?",
    checkAgain: "पुन्हा तपासा",
    share: "शेअर करा",

    // Decisions
    irrigateNow: "आत्ता सिंचन करा!",
    waitDecision: "थांबा आणि पहा",
    noIrrigate: "सिंचनाची गरज नाही",

    // Reasoning
    reasonDryNoRainHigh: "तुमची माती कोरडी आहे आणि पावसाची शक्यता नाही. {crop} ला भरपूर पाणी लागते, लगेच सिंचन करा.",
    reasonDryNoRainLow: "माती कोरडी आहे आणि पाऊस येत नाही. {crop} ला कमी पाणी लागते, तरीही सिंचन करा.",
    reasonDryNoRainMedium: "माती कोरडी आहे आणि पाऊस अपेक्षित नाही. {crop} ला मध्यम पाणी लागते — लवकर सिंचन करा.",
    reasonDryRain: "माती कोरडी आहे पण पाऊस येण्याची शक्यता आहे. पावसाची वाट पहा — {crop} ला पाणी मिळेल.",
    reasonWetNoRainHigh: "माती ओलसर आहे पण {crop} ला जास्त पाणी लागते आणि पाऊस नाही. लक्ष ठेवा.",
    reasonWetNoRainLow: "मातीत पुरेसा ओलावा आहे आणि {crop} ला कमी पाणी लागते. सिंचनाची गरज नाही.",
    reasonWetNoRainMedium: "माती ओलसर आहे आणि {crop} ची पाण्याची गरज मध्यम आहे. उद्या पुन्हा तपासा.",
    reasonWetRain: "माती ओलसर आहे आणि पाऊसही येत आहे. {crop} ची काळजी घेतली जात आहे — सिंचन करू नका.",

    back: "मागे",
  }
};

/**
 * Get translation for a key in the current language
 * @param {string} key - Translation key
 * @param {object} vars - Variables to interpolate (e.g., {crop: "Rice"})
 * @returns {string}
 */
function t(key, vars = {}) {
  const lang = window.appState?.language || 'en';
  let text = translations[lang]?.[key] || translations.en[key] || key;

  // Interpolate variables like {crop}
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
  }

  return text;
}

/**
 * Update all elements with data-i18n attribute
 */
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Update body class for font
  const lang = window.appState?.language || 'en';
  document.body.classList.remove('lang-en', 'lang-hi', 'lang-mr');
  document.body.classList.add(`lang-${lang}`);
}
