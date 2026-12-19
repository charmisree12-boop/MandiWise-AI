import type { LanguageCode } from '../types/market.ts';

export interface TranslationDict {
  brand: string;
  tagline: string;
  navAdvisor: string;
  navMarkets: string;
  navCalculator: string;
  navSaved: string;
  ctaAnalyze: string;
  heroHeading: string;
  heroSubheading: string;
  simulatedDataBanner: string;
  fxNoticeLabel: string;
  languageLabel: string;
  currencyLabel: string;
  voiceButton: string;
  voiceListening: string;
  voiceUnsupported: string;
  voiceHint: string;
  formTitle: string;
  locationLabel: string;
  locationPlaceholder: string;
  vegetableLabel: string;
  customVegetableLabel: string;
  customVegetablePlaceholder: string;
  quantityLabel: string;
  unitKg: string;
  unitTonnes: string;
  gradeLabel: string;
  gradeA: string;
  gradeB: string;
  gradeC: string;
  harvestDateLabel: string;
  storageDaysLabel: string;
  holdDaysLabel: string;
  sellToday: string;
  daysLabel: string;
  transportPerKmLabel: string;
  storagePerDayLabel: string;
  handlingCostLabel: string;
  recalculateBtn: string;
  askAiBtn: string;
  aiLoading: string;
  savePlanBtn: string;
  savedConfirm: string;
  bestMarketTitle: string;
  runnerUpTitle: string;
  netProfitLabel: string;
  profitPerKgLabel: string;
  marginLabel: string;
  distanceLabel: string;
  spoilageLabel: string;
  uncertaintyLabel: string;
  uncertaintyLow: string;
  uncertaintyMedium: string;
  uncertaintyHigh: string;
  timingTitle: string;
  recommendedSellDay: string;
  marketTableTitle: string;
  marketTableHint: string;
  colMarket: string;
  colDistance: string;
  colTodayPrice: string;
  col3DayPrice: string;
  col7DayPrice: string;
  colCosts: string;
  colSpoilage: string;
  colNetProfit: string;
  colSource: string;
  sourceSimulated: string;
  sourceFarmer: string;
  editPriceBtn: string;
  resetPriceBtn: string;
  saveQuoteBtn: string;
  cancelBtn: string;
  profitChartTitle: string;
  priceChartTitle: string;
  aiSectionTitle: string;
  aiEmptyPrompt: string;
  aiBestReason: string;
  aiRunnerUpReason: string;
  aiTimingAdvice: string;
  aiUncertaintyNote: string;
  aiActionSteps: string;
  calcTitle: string;
  calcFormula: string;
  calcRevenue: string;
  calcTransport: string;
  calcStorage: string;
  calcHandling: string;
  calcSpoilage: string;
  calcNetProfit: string;
  savedPlansTitle: string;
  savedEmpty: string;
  deleteBtn: string;
  loadBtn: string;
  validationLocation: string;
  validationVegetable: string;
  validationQuantity: string;
  validationCosts: string;
  footerNote: string;
  vegNames: Record<string, string>;
}

const en: TranslationDict = {
  brand: 'MandiWise',
  tagline: 'Sell Smart, Not Fast',
  navAdvisor: 'Advisor',
  navMarkets: 'Markets',
  navCalculator: 'Calculator',
  navSaved: 'Saved Plans',
  ctaAnalyze: 'Get AI Advice',
  heroHeading: 'Choose the right market and day for maximum net profit',
  heroSubheading:
    'Compare nearby wholesale markets after transport, storage, handling, and spoilage costs. Enter your harvest details below or speak in your language.',
  simulatedDataBanner: 'Simulated Market Reference Data — Not a live mandi feed. Click any price to enter a real local quote.',
  fxNoticeLabel: 'Simulated reference FX rates',
  languageLabel: 'Language',
  currencyLabel: 'Currency',
  voiceButton: 'Speak details',
  voiceListening: 'Listening... speak crop, quantity, and location',
  voiceUnsupported: 'Voice input is not supported in this browser. Please type your details.',
  voiceHint: 'Try saying: "500 kg tomato in Guntur Grade A"',
  formTitle: 'Harvest & Cost Details',
  locationLabel: 'Farmer Location',
  locationPlaceholder: 'e.g. Guntur, Pune, Bengaluru',
  vegetableLabel: 'Vegetable',
  customVegetableLabel: 'Custom Vegetable Name',
  customVegetablePlaceholder: 'e.g. Drumstick, Bottle Gourd',
  quantityLabel: 'Quantity Available',
  unitKg: 'kg',
  unitTonnes: 'tonnes',
  gradeLabel: 'Quality / Grade',
  gradeA: 'Grade A (Premium)',
  gradeB: 'Grade B (Standard)',
  gradeC: 'Grade C (Economy)',
  harvestDateLabel: 'Harvest Date',
  storageDaysLabel: 'Max Storage Life (days)',
  holdDaysLabel: 'When to Sell',
  sellToday: 'Sell Today',
  daysLabel: 'days',
  transportPerKmLabel: 'Transport Cost (per km)',
  storagePerDayLabel: 'Storage Cost (per day)',
  handlingCostLabel: 'Handling Cost (total)',
  recalculateBtn: 'Compare Markets',
  askAiBtn: 'Ask Gemini Advisor',
  aiLoading: 'Analyzing markets with Gemini...',
  savePlanBtn: 'Save Plan',
  savedConfirm: 'Saved to local SQLite history',
  bestMarketTitle: 'Best Market',
  runnerUpTitle: 'Second-Best Market',
  netProfitLabel: 'Net Profit',
  profitPerKgLabel: 'per kg',
  marginLabel: 'Margin',
  distanceLabel: 'Distance',
  spoilageLabel: 'Spoilage',
  uncertaintyLabel: 'Price Uncertainty',
  uncertaintyLow: 'Low',
  uncertaintyMedium: 'Medium',
  uncertaintyHigh: 'High',
  timingTitle: 'Optimal Selling Window',
  recommendedSellDay: 'Best day to sell',
  marketTableTitle: 'Nearby Market Price Comparison',
  marketTableHint: 'Simulated reference baselines are clearly labeled. Enter a real mandi quote to override any row.',
  colMarket: 'Market',
  colDistance: 'Distance',
  colTodayPrice: 'Today',
  col3DayPrice: '3-Day Est.',
  col7DayPrice: '7-Day Est.',
  colCosts: 'Total Costs',
  colSpoilage: 'Spoilage',
  colNetProfit: 'Net Profit',
  colSource: 'Source',
  sourceSimulated: 'Simulated ref.',
  sourceFarmer: 'Farmer quote',
  editPriceBtn: 'Enter quote',
  resetPriceBtn: 'Reset',
  saveQuoteBtn: 'Save',
  cancelBtn: 'Cancel',
  profitChartTitle: 'Net Profit Comparison by Market',
  priceChartTitle: '7-Day Price Estimate & Uncertainty Range',
  aiSectionTitle: 'AI Market Advisor',
  aiEmptyPrompt: 'Click "Ask Gemini Advisor" to generate a detailed explanation, price uncertainty guidance, and selling steps in your selected language.',
  aiBestReason: 'Why the Best Market Wins',
  aiRunnerUpReason: 'Why Consider the Runner-Up',
  aiTimingAdvice: 'Sell Now vs. Wait',
  aiUncertaintyNote: 'Price Uncertainty & Risk',
  aiActionSteps: 'Practical Next Steps',
  calcTitle: 'Profit Breakdown Calculator',
  calcFormula: 'Net Profit = Selling Revenue − Transport − Storage − Handling − Estimated Spoilage',
  calcRevenue: 'Selling Revenue',
  calcTransport: 'Transportation Cost',
  calcStorage: 'Storage Cost',
  calcHandling: 'Handling Cost',
  calcSpoilage: 'Estimated Spoilage Cost',
  calcNetProfit: 'Net Profit',
  savedPlansTitle: 'Saved Selling Plans',
  savedEmpty: 'No saved plans yet. Compare a market above and click "Save Plan" to keep it in your SQLite history.',
  deleteBtn: 'Delete',
  loadBtn: 'Load',
  validationLocation: 'Please enter your farm location.',
  validationVegetable: 'Please enter the custom vegetable name.',
  validationQuantity: 'Quantity must be greater than zero.',
  validationCosts: 'Costs cannot be negative.',
  footerNote: 'MandiWise · Market prices marked "Simulated ref." and FX rates are reference estimates, not live trading feeds.',
  vegNames: {
    tomato: 'Tomato',
    onion: 'Onion',
    potato: 'Potato',
    brinjal: 'Brinjal',
    carrot: 'Carrot',
    cabbage: 'Cabbage',
    cauliflower: 'Cauliflower',
    chilli: 'Chilli',
    beans: 'Beans',
    spinach: 'Spinach',
    cucumber: 'Cucumber',
    ladies_finger: 'Ladies Finger',
    green_peas: 'Green Peas',
    beetroot: 'Beetroot',
    other: 'Other (Custom)',
  },
};

const te: TranslationDict = {
  ...en,
  tagline: 'తెలివిగా అమ్మండి, తొందరగా కాదు',
  navAdvisor: 'సలహాదారు',
  navMarkets: 'మార్కెట్లు',
  navCalculator: 'కాలిక్యులేటర్',
  navSaved: 'సేవ్ చేసినవి',
  ctaAnalyze: 'AI సలహా పొందండి',
  heroHeading: 'గరిష్ట నికర లాభం కోసం సరైన మార్కెట్ మరియు రోజును ఎంచుకోండి',
  heroSubheading:
    'రవాణా, నిల్వ, హ్యాండ్లింగ్ మరియు చెడిపోయే నష్టాలను తీసివేసి సమీప మార్కెట్లను పోల్చండి.',
  simulatedDataBanner: 'అనుకరణ మార్కెట్ ధరలు — ఇవి లైవ్ ధరలు కావు. మీ స్థానిక ధరను నమోదు చేయడానికి ధరపై క్లిక్ చేయండి.',
  fxNoticeLabel: 'అనుకరణ మార్పిడి రేట్లు',
  languageLabel: 'భాష',
  currencyLabel: 'కరెన్సీ',
  voiceButton: 'మాట్లాడి నమోదు చేయండి',
  voiceListening: 'వింటున్నాను... పంట, పరిమాణం, ప్రాంతం చెప్పండి',
  voiceUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు.',
  voiceHint: 'ఉదా: "Guntur 500 kg tomato Grade A"',
  formTitle: 'పంట & ఖర్చు వివరాలు',
  locationLabel: 'రైతు ప్రాంతం',
  vegetableLabel: 'కూరగాయ',
  customVegetableLabel: 'ఇతర కూరగాయ పేరు',
  quantityLabel: 'అందుబాటులో ఉన్న పరిమాణం',
  unitKg: 'కిలోలు',
  unitTonnes: 'టన్నులు',
  gradeLabel: 'నాణ్యత / గ్రేడ్',
  gradeA: 'గ్రేడ్ A (ప్రీమియం)',
  gradeB: 'గ్రేడ్ B (సాధారణం)',
  gradeC: 'గ్రేడ్ C (తక్కువ ధర)',
  harvestDateLabel: 'కోత తేదీ',
  storageDaysLabel: 'నిల్వ ఉండగల రోజులు',
  holdDaysLabel: 'ఎప్పుడు అమ్మాలి',
  sellToday: 'ఈరోజే అమ్మండి',
  daysLabel: 'రోజులు',
  transportPerKmLabel: 'రవాణా ఖర్చు (కి.మీ.కు)',
  storagePerDayLabel: 'నిల్వ ఖర్చు (రోజుకు)',
  handlingCostLabel: 'హ్యాండ్లింగ్ ఖర్చు (మొత్తం)',
  recalculateBtn: 'మార్కెట్లను పోల్చండి',
  askAiBtn: 'Gemini సలహా అడగండి',
  aiLoading: 'Gemini విశ్లేషిస్తోంది...',
  savePlanBtn: 'ప్లాన్ సేవ్ చేయండి',
  bestMarketTitle: 'ఉత్తమ మార్కెట్',
  runnerUpTitle: 'రెండవ ఉత్తమ మార్కెట్',
  netProfitLabel: 'నికర లాభం',
  distanceLabel: 'దూరం',
  spoilageLabel: 'చెడిపోయే నష్టం',
  uncertaintyLabel: 'ధర అనిశ్చితి',
  uncertaintyLow: 'తక్కువ',
  uncertaintyMedium: 'మధ్యస్థం',
  uncertaintyHigh: 'ఎక్కువ',
  timingTitle: 'అమ్మకానికి సరైన సమయం',
  recommendedSellDay: 'అమ్మడానికి ఉత్తమ రోజు',
  marketTableTitle: 'సమీప మార్కెట్ ధరల పోలిక',
  marketTableHint: 'అనుకరణ ధరలు స్పష్టంగా చూపబడ్డాయి. మీ స్థానిక ధరను నమోదు చేయడానికి ధర మార్చండి క్లిక్ చేయండి.',
  colMarket: 'మార్కెట్',
  colDistance: 'దూరం',
  colTodayPrice: 'ఈరోజు',
  col3DayPrice: '3 రోజుల అంచనా',
  col7DayPrice: '7 రోజుల అంచనా',
  colCosts: 'మొత్తం ఖర్చు',
  colSpoilage: 'నష్టం',
  colNetProfit: 'నికర లాభం',
  colSource: 'మూలం',
  sourceSimulated: 'అనుకరణ ధర',
  sourceFarmer: 'రైతు ధర',
  editPriceBtn: 'ధర మార్చండి',
  resetPriceBtn: 'రీసెట్',
  saveQuoteBtn: 'సేవ్',
  cancelBtn: 'రద్దు',
  profitChartTitle: 'మార్కెట్ వారీగా నికర లాభం',
  priceChartTitle: '7 రోజుల ధర అంచనా & అనిశ్చితి',
  aiSectionTitle: 'AI మార్కెట్ సలహాదారు',
  aiEmptyPrompt: 'మీ భాషలో వివరణ, ధర అనిశ్చితి మరియు అమ్మకపు సూచనల కోసం "Gemini సలహా అడగండి" పై క్లిక్ చేయండి.',
  aiBestReason: 'ఉత్తమ మార్కెట్ ఎందుకు మేలు',
  aiRunnerUpReason: 'రెండవ మార్కెట్ ఎంపిక',
  aiTimingAdvice: 'ఈరోజు అమ్మాలా? వేచి ఉండాలా?',
  aiUncertaintyNote: 'ధర అనిశ్చితి & ప్రమాదం',
  aiActionSteps: 'తదుపరి చర్యలు',
  calcTitle: 'లాభం లెక్కింపు',
  calcRevenue: 'అమ్మకపు ఆదాయం',
  calcTransport: 'రవాణా ఖర్చు',
  calcStorage: 'నిల్వ ఖర్చు',
  calcHandling: 'హ్యాండ్లింగ్ ఖర్చు',
  calcSpoilage: 'చెడిపోయే నష్టం',
  calcNetProfit: 'నికర లాభం',
  savedPlansTitle: 'సేవ్ చేసిన ప్రణాళికలు',
  deleteBtn: 'తొలగించు',
  loadBtn: 'లోడ్ చేయండి',
  vegNames: {
    tomato: 'టమాటా',
    onion: 'ఉల్లిపాయ',
    potato: 'బంగాళదుంప',
    brinjal: 'వంకాయ',
    carrot: 'క్యారెట్',
    cabbage: 'క్యాబేజీ',
    cauliflower: 'కాలీఫ్లవర్',
    chilli: 'మిర్చి',
    beans: 'బీన్స్',
    spinach: 'పాలకూర',
    cucumber: 'దోసకాయ',
    ladies_finger: 'బెండకాయ',
    green_peas: 'బఠానీ',
    beetroot: 'బీట్‌రూట్',
    other: 'ఇతర కూరగాయ',
  },
};

const hi: TranslationDict = {
  ...en,
  tagline: 'समझदारी से बेचें, जल्दबाज़ी में नहीं',
  navAdvisor: 'सलाहकार',
  navMarkets: 'मंडियाँ',
  navCalculator: 'कैलकुलेटर',
  navSaved: 'सहेजे गए',
  ctaAnalyze: 'AI सलाह लें',
  heroHeading: 'अधिकतम शुद्ध लाभ के लिए सही मंडी और सही दिन चुनें',
  heroSubheading:
    'परिवहन, भंडारण, हैंडलिंग और खराबी की लागत घटाकर नज़दीकी मंडियों की तुलना करें।',
  simulatedDataBanner: 'अनुमानित संदर्भ मंडी भाव — यह लाइव भाव नहीं है। असली भाव दर्ज करने के लिए किसी भी कीमत पर क्लिक करें।',
  fxNoticeLabel: 'अनुमानित विनिमय दरें',
  languageLabel: 'भाषा',
  currencyLabel: 'मुद्रा',
  voiceButton: 'बोलकर दर्ज करें',
  voiceListening: 'सुन रहे हैं... फसल, मात्रा और स्थान बोलें',
  voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।',
  formTitle: 'फसल और लागत विवरण',
  locationLabel: 'किसान का स्थान',
  vegetableLabel: 'सब्ज़ी',
  customVegetableLabel: 'अन्य सब्ज़ी का नाम',
  quantityLabel: 'उपलब्ध मात्रा',
  unitKg: 'किलो',
  unitTonnes: 'टन',
  gradeLabel: 'गुणवत्ता / ग्रेड',
  gradeA: 'ग्रेड A (प्रीमियम)',
  gradeB: 'ग्रेड B (सामान्य)',
  gradeC: 'ग्रेड C (साधारण)',
  harvestDateLabel: 'कटाई की तारीख',
  storageDaysLabel: 'अधिकतम भंडारण अवधि (दिन)',
  holdDaysLabel: 'कब बेचें',
  sellToday: 'आज बेचें',
  daysLabel: 'दिन',
  transportPerKmLabel: 'परिवहन लागत (प्रति किमी)',
  storagePerDayLabel: 'भंडारण लागत (प्रति दिन)',
  handlingCostLabel: 'हैंडलिंग लागत (कुल)',
  recalculateBtn: 'मंडियों की तुलना करें',
  askAiBtn: 'Gemini सलाह लें',
  aiLoading: 'Gemini विश्लेषण कर रहा है...',
  savePlanBtn: 'योजना सहेजें',
  bestMarketTitle: 'सर्वोत्तम मंडी',
  runnerUpTitle: 'दूसरी सबसे अच्छी मंडी',
  netProfitLabel: 'शुद्ध लाभ',
  distanceLabel: 'दूरी',
  spoilageLabel: 'खराबी',
  uncertaintyLabel: 'मूल्य अनिश्चितता',
  uncertaintyLow: 'कम',
  uncertaintyMedium: 'मध्यम',
  uncertaintyHigh: 'अधिक',
  timingTitle: 'बेचने का सर्वोत्तम समय',
  recommendedSellDay: 'बेचने का सबसे अच्छा दिन',
  marketTableTitle: 'नज़दीकी मंडी भाव तुलना',
  marketTableHint: 'अनुमानित भाव स्पष्ट रूप से चिह्नित हैं। किसी भी मंडी में अपना असली भाव दर्ज करने के लिए "भाव बदलें" दबाएँ।',
  colMarket: 'मंडी',
  colDistance: 'दूरी',
  colTodayPrice: 'आज',
  col3DayPrice: '3-दिन अनुमान',
  col7DayPrice: '7-दिन अनुमान',
  colCosts: 'कुल लागत',
  colSpoilage: 'खराबी',
  colNetProfit: 'शुद्ध लाभ',
  colSource: 'स्रोत',
  sourceSimulated: 'अनुमानित भाव',
  sourceFarmer: 'किसान भाव',
  editPriceBtn: 'भाव बदलें',
  resetPriceBtn: 'रीसेट',
  saveQuoteBtn: 'सहेजें',
  cancelBtn: 'रद्द करें',
  profitChartTitle: 'मंडी अनुसार शुद्ध लाभ',
  priceChartTitle: '7-दिन भाव अनुमान और अनिश्चितता',
  aiSectionTitle: 'AI मंडी सलाहकार',
  aiEmptyPrompt: 'अपनी भाषा में स्पष्ट कारण, मूल्य अनिश्चितता और बिक्री सुझाव पाने के लिए "Gemini सलाह लें" दबाएँ।',
  aiBestReason: 'सर्वोत्तम मंडी क्यों बेहतर है',
  aiRunnerUpReason: 'दूसरी मंडी का विकल्प',
  aiTimingAdvice: 'आज बेचें या रुकें',
  aiUncertaintyNote: 'भाव अनिश्चितता और जोखिम',
  aiActionSteps: 'अगले कदम',
  calcTitle: 'लाभ विभाजन कैलकुलेटर',
  calcRevenue: 'बिक्री आय',
  calcTransport: 'परिवहन लागत',
  calcStorage: 'भंडारण लागत',
  calcHandling: 'हैंडलिंग लागत',
  calcSpoilage: 'अनुमानित खराबी लागत',
  calcNetProfit: 'शुद्ध लाभ',
  savedPlansTitle: 'सहेजी गई योजनाएँ',
  deleteBtn: 'हटाएँ',
  loadBtn: 'लोड करें',
  vegNames: {
    tomato: 'टमाटर',
    onion: 'प्याज़',
    potato: 'आलू',
    brinjal: 'बैंगन',
    carrot: 'गाजर',
    cabbage: 'पत्ता गोभी',
    cauliflower: 'फूलगोभी',
    chilli: 'मिर्च',
    beans: 'बीन्स',
    spinach: 'पालक',
    cucumber: 'खीरा',
    ladies_finger: 'भिंडी',
    green_peas: 'हरी मटर',
    beetroot: 'चुकंदर',
    other: 'अन्य सब्ज़ी',
  },
};

const ta: TranslationDict = {
  ...en,
  tagline: 'புத்திசாலித்தனமாக விற்பனை செய்யுங்கள்',
  navAdvisor: 'ஆலோசகர்',
  navMarkets: 'சந்தைகள்',
  navCalculator: 'கணக்கீட்டாளர்',
  navSaved: 'சேமித்தவை',
  ctaAnalyze: 'AI ஆலோசனை',
  heroHeading: 'அதிகபட்ச நிகர லாபத்திற்கு சரியான சந்தையையும் நாளையும் தேர்ந்தெடுக்கவும்',
  simulatedDataBanner: 'மாதிரி சந்தை விலைகள் — நேரடி விலை அல்ல. உள்ளூர் விலையை உள்ளிட கிளிக் செய்யவும்.',
  languageLabel: 'மொழி',
  currencyLabel: 'நாணயம்',
  voiceButton: 'குரல் உள்ளீடு',
  formTitle: 'அறுவடை & செலவு விவரங்கள்',
  locationLabel: 'விவசாயி இடம்',
  vegetableLabel: 'காய்கறி',
  quantityLabel: 'அளவு',
  unitKg: 'கிலோ',
  unitTonnes: 'டன்',
  gradeLabel: 'தரம்',
  recalculateBtn: 'சந்தைகளை ஒப்பிடுக',
  askAiBtn: 'Gemini ஆலோசனை',
  savePlanBtn: 'சேமி',
  bestMarketTitle: 'சிறந்த சந்தை',
  runnerUpTitle: 'இரண்டாவது சிறந்த சந்தை',
  netProfitLabel: 'நிகர லாபம்',
  uncertaintyLabel: 'விலை நிச்சயமற்ற தன்மை',
  vegNames: {
    tomato: 'தக்காளி',
    onion: 'வெங்காயம்',
    potato: 'உருளைக்கிழங்கு',
    brinjal: 'கத்திரிக்காய்',
    carrot: 'கேரட்',
    cabbage: 'முட்டைக்கோஸ்',
    cauliflower: 'காலிஃபிளவர்',
    chilli: 'மிளகாய்',
    beans: 'பீன்ஸ்',
    spinach: 'கீரை',
    cucumber: 'வெள்ளரிக்காய்',
    ladies_finger: 'வெண்டைக்காய்',
    green_peas: 'பச்சை பட்டாணி',
    beetroot: 'பீட்ரூட்',
    other: 'மற்றவை',
  },
};

const kn: TranslationDict = {
  ...en,
  tagline: 'ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ಮಾರಾಟ ಮಾಡಿ',
  navAdvisor: 'ಸಲಹೆಗಾರ',
  navMarkets: 'ಮಾರುಕಟ್ಟೆಗಳು',
  navCalculator: 'ಲೆಕ್ಕಾಚಾರ',
  navSaved: 'ಉಳಿಸಿದವು',
  ctaAnalyze: 'AI ಸಲಹೆ',
  heroHeading: 'ಗರಿಷ್ಠ ನಿವ್ವಳ ಲಾಭಕ್ಕಾಗಿ ಸರಿಯಾದ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ದಿನವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  simulatedDataBanner: 'ಮಾದರಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು — ನೇರ ದರವಲ್ಲ. ನೈಜ ಸ್ಥಳೀಯ ಬೆಲೆ ನಮೂದಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ.',
  languageLabel: 'ಭಾಷೆ',
  currencyLabel: 'ಕರೆನ್ಸಿ',
  voiceButton: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್',
  formTitle: 'ಬೆಳೆ ಮತ್ತು ವೆಚ್ಚ ವಿವರಗಳು',
  locationLabel: 'ಸ್ಥಳ',
  vegetableLabel: 'ತರಕಾರಿ',
  quantityLabel: 'ಪ್ರಮಾಣ',
  recalculateBtn: 'ಮಾರುಕಟ್ಟೆ ಹೋಲಿಸಿ',
  askAiBtn: 'Gemini ಸಲಹೆ ಪಡೆಯಿರಿ',
  bestMarketTitle: 'ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆ',
  runnerUpTitle: 'ಎರಡನೇ ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆ',
  netProfitLabel: 'ನಿವ್ವಳ ಲಾಭ',
  vegNames: {
    tomato: 'ಟೊಮ್ಯಾಟೊ',
    onion: 'ಈರುಳ್ಳಿ',
    potato: 'ಆಲೂಗಡ್ಡೆ',
    brinjal: 'ಬದನೆಕಾಯಿ',
    carrot: 'ಕ್ಯಾರೆಟ್',
    cabbage: 'ಎಲೆಕೋಸು',
    cauliflower: 'ಹೂಕೋಸು',
    chilli: 'ಮೆಣಸಿನಕಾಯಿ',
    beans: 'ಬೀನ್ಸ್',
    spinach: 'ಪಾಲಕ್',
    cucumber: 'ಸೌತೆಕಾಯಿ',
    ladies_finger: 'ಬೆಂಡೆಕಾಯಿ',
    green_peas: 'ಹಸಿರು ಬಟಾಣಿ',
    beetroot: 'ಬೀಟ್‌ರೂಟ್',
    other: 'ಇತರೆ',
  },
};

const ml: TranslationDict = {
  ...en,
  tagline: 'ബുദ്ധിപൂർവം വിൽക്കൂ',
  navAdvisor: 'ഉപദേശകൻ',
  navMarkets: 'മാർക്കറ്റുകൾ',
  navCalculator: 'കാൽക്കുലേറ്റർ',
  navSaved: 'സേവ് ചെയ്തവ',
  ctaAnalyze: 'AI ഉപദേശം',
  heroHeading: 'പരമാവധി അറ്റാദായത്തിനായി ശരിയായ മാർക്കറ്റും ദിവസവും തിരഞ്ഞെടുക്കൂ',
  simulatedDataBanner: 'മാതൃകാ മാർക്കറ്റ് വിലകൾ — തത്സമയ വിലയല്ല. പ്രാദേശിക വില നൽകാൻ ക്ലിക്ക് ചെയ്യുക.',
  languageLabel: 'ഭാഷ',
  currencyLabel: 'കറൻസി',
  voiceButton: 'ശബ്ദ ഇൻപുട്ട്',
  formTitle: 'വിളയും ചെലവ് വിവരങ്ങളും',
  locationLabel: 'സ്ഥലം',
  vegetableLabel: 'പച്ചക്കറി',
  quantityLabel: 'അളവ്',
  recalculateBtn: 'മാർക്കറ്റുകൾ താരതമ്യം ചെയ്യുക',
  askAiBtn: 'Gemini ഉപദേശം തേടുക',
  bestMarketTitle: 'മികച്ച മാർക്കറ്റ്',
  runnerUpTitle: 'രണ്ടാമത്തെ മികച്ച മാർക്കറ്റ്',
  netProfitLabel: 'അറ്റാദായം',
  vegNames: {
    tomato: 'തക്കാളി',
    onion: 'സവാള',
    potato: 'ഉരുളക്കിഴങ്ങ്',
    brinjal: 'വഴുതനങ്ങ',
    carrot: 'കാരറ്റ്',
    cabbage: 'കാബേജ്',
    cauliflower: 'കോളിഫ്ലവർ',
    chilli: 'മുളക്',
    beans: 'ബീൻസ്',
    spinach: 'ചീര',
    cucumber: 'വെള്ളരിക്ക',
    ladies_finger: 'വെണ്ടയ്ക്ക',
    green_peas: 'പച്ചപ്പട്ടാണി',
    beetroot: 'ബീറ്റ്റൂട്ട്',
    other: 'മറ്റുള്ളവ',
  },
};

const mr: TranslationDict = {
  ...en,
  tagline: 'हुशारीने विका, घाईने नाही',
  navAdvisor: 'सल्लागार',
  navMarkets: 'बाजारभाव',
  navCalculator: 'कॅल्क्युलेटर',
  navSaved: 'जतन केलेले',
  ctaAnalyze: 'AI सल्ला घ्या',
  heroHeading: 'जास्तीत जास्त निव्वळ नफ्यासाठी योग्य बाजार आणि दिवस निवडा',
  simulatedDataBanner: 'नमुना बाजारभाव — हे थेट दर नाहीत. स्थानिक दर बदलण्यासाठी क्लिक करा.',
  languageLabel: 'भाषा',
  currencyLabel: 'चलन',
  voiceButton: 'बोलून नोंदवा',
  formTitle: 'पीक व खर्च तपशील',
  locationLabel: 'शेतकऱ्याचे ठिकाण',
  vegetableLabel: 'भाजी',
  quantityLabel: 'उपलब्ध प्रमाण',
  recalculateBtn: 'बाजार तुलना करा',
  askAiBtn: 'Gemini सल्ला घ्या',
  bestMarketTitle: 'सर्वोत्तम बाजार',
  runnerUpTitle: 'दुसरा सर्वोत्तम बाजार',
  netProfitLabel: 'निव्वळ नफा',
  vegNames: {
    tomato: 'टोमॅटो',
    onion: 'कांदा',
    potato: 'बटाटा',
    brinjal: 'वांगी',
    carrot: 'गाजर',
    cabbage: 'कोबी',
    cauliflower: 'फ्लॉवर',
    chilli: 'मिरची',
    beans: 'बीन्स',
    spinach: 'पालक',
    cucumber: 'काकडी',
    ladies_finger: 'भेंडी',
    green_peas: 'वाटाणा',
    beetroot: 'बीट',
    other: 'इतर',
  },
};

const bn: TranslationDict = {
  ...en,
  tagline: 'বুদ্ধি করে বিক্রি করুন',
  navAdvisor: 'পরামর্শদাতা',
  navMarkets: 'বাজার',
  navCalculator: 'ক্যালকুলেটর',
  navSaved: 'সংরক্ষিত',
  ctaAnalyze: 'AI পরামর্শ',
  heroHeading: 'সর্বাধিক নিট লাভের জন্য সঠিক বাজার ও দিন বেছে নিন',
  simulatedDataBanner: 'নমুনা বাজার দর — এটি লাইভ দর নয়। আসল দর দিতে ক্লিক করুন।',
  languageLabel: 'ভাষা',
  currencyLabel: 'মুদ্রা',
  voiceButton: 'ভয়েস ইনপুট',
  formTitle: 'ফসল ও খরচের বিবরণ',
  locationLabel: 'অবস্থান',
  vegetableLabel: 'সবজি',
  quantityLabel: 'পরিমাণ',
  recalculateBtn: 'বাজার তুলনা করুন',
  askAiBtn: 'Gemini পরামর্শ নিন',
  bestMarketTitle: 'সেরা বাজার',
  runnerUpTitle: 'দ্বিতীয় সেরা বাজার',
  netProfitLabel: 'নিট লাভ',
  vegNames: {
    tomato: 'টমেটো',
    onion: 'পেঁয়াজ',
    potato: 'আলু',
    brinjal: 'বেগুন',
    carrot: 'গাজর',
    cabbage: 'বাঁধাকপি',
    cauliflower: 'ফুলকপি',
    chilli: 'লঙ্কা',
    beans: 'শিম',
    spinach: 'পালং শাক',
    cucumber: 'শসা',
    ladies_finger: 'ঢেঁড়স',
    green_peas: 'মটরশুঁটি',
    beetroot: 'বিট',
    other: 'অন্যান্য',
  },
};

const ur: TranslationDict = {
  ...en,
  tagline: 'سمجھداری سے بیچیں، جلدی میں نہیں',
  navAdvisor: 'مشیر',
  navMarkets: 'منڈیاں',
  navCalculator: 'کیلکولیٹر',
  navSaved: 'محفوظ منصوبے',
  ctaAnalyze: 'AI مشورہ لیں',
  heroHeading: 'زیادہ سے زیادہ خالص منافع کے لیے صحیح منڈی اور دن کا انتخاب کریں',
  simulatedDataBanner: 'فرضی حوالہ جاتی منڈی قیمتیں — یہ لائیو ریٹ نہیں ہیں۔ مقامی قیمت درج کرنے کے لیے کلک کریں۔',
  languageLabel: 'زبان',
  currencyLabel: 'کرنسی',
  voiceButton: 'آواز سے درج کریں',
  formTitle: 'فصل اور لاگت کی تفصیلات',
  locationLabel: 'علاقہ',
  vegetableLabel: 'سبزی',
  quantityLabel: 'مقدار',
  recalculateBtn: 'منڈیوں کا موازنہ کریں',
  askAiBtn: 'Gemini مشورہ لیں',
  bestMarketTitle: 'بہترین منڈی',
  runnerUpTitle: 'دوسری بہترین منڈی',
  netProfitLabel: 'خالص منافع',
  vegNames: {
    tomato: 'ٹماٹر',
    onion: 'پیاز',
    potato: 'آلو',
    brinjal: 'بینگن',
    carrot: 'گاجر',
    cabbage: 'بند گوبھی',
    cauliflower: 'پھول گوبھی',
    chilli: 'مرچ',
    beans: 'پھلیاں',
    spinach: 'پالک',
    cucumber: 'کھیرا',
    ladies_finger: 'بھنڈی',
    green_peas: 'مٹر',
    beetroot: 'چقندر',
    other: 'دیگر',
  },
};

const es: TranslationDict = {
  ...en,
  tagline: 'Vende inteligente, no rápido',
  navAdvisor: 'Asesor',
  navMarkets: 'Mercados',
  navCalculator: 'Calculadora',
  navSaved: 'Guardados',
  ctaAnalyze: 'Consejo IA',
  heroHeading: 'Elige el mejor mercado y día para maximizar tu ganancia neta',
  simulatedDataBanner: 'Precios de referencia simulados — no es un mercado en vivo. Haz clic para ingresar una cotización real.',
  languageLabel: 'Idioma',
  currencyLabel: 'Moneda',
  voiceButton: 'Entrada por voz',
  formTitle: 'Detalles de cosecha y costos',
  locationLabel: 'Ubicación',
  vegetableLabel: 'Verdura',
  quantityLabel: 'Cantidad disponible',
  recalculateBtn: 'Comparar mercados',
  askAiBtn: 'Consultar a Gemini',
  bestMarketTitle: 'Mejor mercado',
  runnerUpTitle: 'Segundo mejor mercado',
  netProfitLabel: 'Ganancia neta',
};

const fr: TranslationDict = {
  ...en,
  tagline: 'Vendez malin, pas vite',
  navAdvisor: 'Conseiller',
  navMarkets: 'Marchés',
  navCalculator: 'Calculateur',
  navSaved: 'Enregistrés',
  ctaAnalyze: 'Conseil IA',
  heroHeading: 'Choisissez le bon marché et le bon jour pour un profit net maximal',
  simulatedDataBanner: 'Prix de référence simulés — non en temps réel. Cliquez pour saisir un tarif local réel.',
  languageLabel: 'Langue',
  currencyLabel: 'Devise',
  voiceButton: 'Saisie vocale',
  formTitle: 'Détails de récolte et coûts',
  locationLabel: 'Localisation',
  vegetableLabel: 'Légume',
  quantityLabel: 'Quantité disponible',
  recalculateBtn: 'Comparer les marchés',
  askAiBtn: 'Demander à Gemini',
  bestMarketTitle: 'Meilleur marché',
  runnerUpTitle: 'Deuxième meilleur marché',
  netProfitLabel: 'Bénéfice net',
};

const gu: TranslationDict = {
  ...en,
  tagline: 'સમજદારીથી વેચો, ઉતાવળમાં નહીં',
  navAdvisor: 'સલાહકાર',
  navMarkets: 'બજારો',
  navCalculator: 'કેલ્ક્યુલેટર',
  navSaved: 'સાચવેલ યોજનાઓ',
  ctaAnalyze: 'AI સલાહ લો',
  languageLabel: 'ભાષા',
  currencyLabel: 'ચલણ',
  bestMarketTitle: 'શ્રેષ્ઠ બજાર',
  runnerUpTitle: 'બીજું શ્રેષ્ઠ બજાર',
  netProfitLabel: 'ચોખ્ખો નફો',
};

const pa: TranslationDict = {
  ...en,
  tagline: 'ਸਮਝਦਾਰੀ ਨਾਲ ਵੇਚੋ, ਕਾਹਲੀ ਵਿੱਚ ਨਹੀਂ',
  navAdvisor: 'ਸਲਾਹਕਾਰ',
  navMarkets: 'ਮੰਡੀਆਂ',
  navCalculator: 'ਕੈਲਕੂਲੇਟਰ',
  navSaved: 'ਸੰਭਾਲੀਆਂ ਯੋਜਨਾਵਾਂ',
  ctaAnalyze: 'AI ਸਲਾਹ ਲਓ',
  languageLabel: 'ਭਾਸ਼ਾ',
  currencyLabel: 'ਮੁਦਰਾ',
  bestMarketTitle: 'ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀ',
  runnerUpTitle: 'ਦੂਜੀ ਵਧੀਆ ਮੰਡੀ',
  netProfitLabel: 'ਸ਼ੁੱਧ ਲਾਭ',
};

const ar: TranslationDict = {
  ...en,
  tagline: 'بِع بذكاء، لا بسرعة',
  navAdvisor: 'المستشار',
  navMarkets: 'الأسواق',
  navCalculator: 'الحاسبة',
  navSaved: 'الخطط المحفوظة',
  ctaAnalyze: 'استشارة الذكاء الاصطناعي',
  languageLabel: 'اللغة',
  currencyLabel: 'العملة',
  bestMarketTitle: 'أفضل سوق',
  runnerUpTitle: 'ثاني أفضل سوق',
  netProfitLabel: 'صافي الربح',
};

const BASE_TRANSLATIONS: Partial<Record<LanguageCode, TranslationDict>> = {
  en,
  te,
  hi,
  ta,
  kn,
  ml,
  mr,
  bn,
  ur,
  gu,
  pa,
  ar,
  es,
  fr,
};

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = new Proxy(
  BASE_TRANSLATIONS as Record<LanguageCode, TranslationDict>,
  {
    get(target, prop: string) {
      return target[prop as LanguageCode] ?? en;
    },
  }
);

export function getTranslation(code: LanguageCode): TranslationDict {
  return BASE_TRANSLATIONS[code] ?? en;
}

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const list = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of list) {
    const code = tag?.toLowerCase().split('-')[0] as LanguageCode;
    if (code && code in BASE_TRANSLATIONS) {
      return code;
    }
  }
  return 'en';
}
