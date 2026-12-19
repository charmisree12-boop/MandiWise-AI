import type { LanguageCode } from '../types/market.ts';

export interface OfferTranslationDict {
  navLabel: string;
  title: string;
  subtitlePrefix: string;
  autoSpeak: string;
  speakBtn: string;
  listeningLabel: string;
  interpretBtn: string;
  interpretingBtn: string;
  manualLink: string;
  manualNote: string;
  transcriptLabel: string;
  transcriptPlaceholder: string;
  confirmTitle: string;
  defaultParseNote: string;
  cropLabel: string;
  customCropLabel: string;
  quantityLabel: string;
  gradeLabel: string;
  locationLabel: string;
  waitDaysLabel: string;
  offeredPriceLabel: string;
  hideBtn: string;
  compareBtn: string;
  comparingBtn: string;
  readAloudBtn: string;
  stopReadingBtn: string;
  traderCardTitle: string;
  grossLabel: string;
  transportLabel: string;
  storageHandlingLabel: string;
  spoilageLabel: string;
  offerVsRunnerLabel: string;
  distanceLabel: string;
  sourceLabel: string;
  waitShort: string;
  verdictBetter: string;
  verdictWorse: string;
  verdictEqual: string;
  aiCaption: string;
  refreshAiLangBtn: string;
  micUnsupported: string;
  micDenied: string;
  micNotFound: string;
  micNoSpeech: string;
  micUnclear: string;
  micStartFailed: string;
  speechCaptured: string;
  ttsUnsupported: string;
  ttsDefaultVoice: string;
  ttsError: string;
  errMissingTranscript: string;
  errMissingLocation: string;
  errMissingCustomVeg: string;
  errInvalidQty: string;
  errInvalidPrice: string;
  errNegativeWait: string;
  errParseFallback: string;
  errCompareFailed: string;
  errNetwork: string;
}

const en: OfferTranslationDict = {
  navLabel: 'Offer Check',
  title: 'Check This Mandi Offer',
  subtitlePrefix:
    'Speak or type your crop, quantity, grade, location, waiting days, and trader offered price',
  autoSpeak: 'Speak reply automatically',
  speakBtn: 'Speak Trader Offer',
  listeningLabel: 'Listening',
  interpretBtn: 'Interpret Offer',
  interpretingBtn: 'Interpreting...',
  manualLink: 'Or enter offer details manually',
  manualNote: 'Edit the offer details below and click Confirm & Compare Offer.',
  transcriptLabel: 'Speech-to-text transcript (you can edit or type here)',
  transcriptPlaceholder:
    'Example: "500 kg tomato Grade A in Guntur, wait 1 day, trader offered {price} {cur} per kg"',
  confirmTitle: 'Confirm or edit extracted offer details',
  defaultParseNote: 'Please review and confirm every detail below before comparing.',
  cropLabel: 'Crop / Vegetable',
  customCropLabel: 'Custom Crop Name',
  quantityLabel: 'Quantity',
  gradeLabel: 'Quality / Grade',
  locationLabel: 'Location',
  waitDaysLabel: 'Waiting Time (days)',
  offeredPriceLabel: 'Trader Offered Price',
  hideBtn: 'Hide',
  compareBtn: 'Confirm & Compare Offer',
  comparingBtn: 'Comparing Offer...',
  readAloudBtn: 'Read Aloud',
  stopReadingBtn: 'Stop Reading',
  traderCardTitle: 'Trader Offer (Farm-Gate)',
  grossLabel: 'Gross',
  transportLabel: 'Transport',
  storageHandlingLabel: 'Storage + Handling',
  spoilageLabel: 'Spoilage',
  offerVsRunnerLabel: 'Offer vs #2',
  distanceLabel: 'Distance',
  sourceLabel: 'Source',
  waitShort: 'Wait',
  verdictBetter: 'Trader offer leaves you with {amount} MORE than best market',
  verdictWorse: 'Trader offer leaves you with {amount} LESS than best market',
  verdictEqual: 'Trader offer is roughly equal to best market after all costs',
  aiCaption: 'Gemini explanation (math computed in code)',
  refreshAiLangBtn: 'Explain in {lang}',
  micUnsupported:
    'Voice input is not supported in this browser. Please type your trader offer details in the box below.',
  micDenied:
    'Microphone permission was denied. Allow microphone access in your browser site settings (or open in a new tab), or type your offer below.',
  micNotFound:
    'No microphone was detected on this device. Please connect a microphone or type your offer below.',
  micNoSpeech: 'No speech detected. Please tap the mic again or type your offer below.',
  micUnclear: 'Voice capture was unclear. Please try again or type your offer below.',
  micStartFailed: 'Voice input could not start. Please type your offer details in the box below.',
  speechCaptured:
    'Speech captured. Review the details below or click "Interpret Offer" to refine them.',
  ttsUnsupported:
    'Read-aloud speech is not supported in this browser. The full result is shown as text below.',
  ttsDefaultVoice:
    'Your device does not have a {lang} voice installed; using the browser default voice.',
  ttsError: 'Could not play spoken reply on this device. The full result remains visible below.',
  errMissingTranscript:
    'Please speak or type your crop, quantity, quality, location, wait time, and trader price first.',
  errMissingLocation: 'Please enter the farm location before comparing.',
  errMissingCustomVeg: 'Please enter the custom vegetable name.',
  errInvalidQty: 'Please enter a valid positive quantity.',
  errInvalidPrice: "Please enter the trader's offered price per kg in {cur}.",
  errNegativeWait: 'Waiting days cannot be negative.',
  errParseFallback: 'Please review and edit the extracted fields manually below.',
  errCompareFailed: 'Unable to compare this trader offer.',
  errNetwork: 'Network error while comparing trader offer.',
};

const te: OfferTranslationDict = {
  navLabel: 'ఆఫర్ తనిఖీ',
  title: 'ఈ మండి ఆఫర్‌ను తనిఖీ చేయండి',
  subtitlePrefix:
    'మీ పంట, పరిమాణం, గ్రేడ్, ప్రాంతం, వేచి ఉండే రోజులు మరియు వ్యాపారి చెప్పిన ధరను మాట్లాడండి లేదా టైప్ చేయండి',
  autoSpeak: 'సమాధానాన్ని ఆటోమేటిక్‌గా చదివి వినిపించండి',
  speakBtn: 'వ్యాపారి ఆఫర్ మాట్లాడండి',
  listeningLabel: 'వింటోంది',
  interpretBtn: 'ఆఫర్ విశ్లేషించండి',
  interpretingBtn: 'విశ్లేషిస్తోంది...',
  manualLink: 'లేదా ఆఫర్ వివరాలు మాన్యువల్‌గా నమోదు చేయండి',
  manualNote: 'క్రింది ఆఫర్ వివరాలను సరిచూసి "నిర్ధారించి పోల్చండి" నొక్కండి.',
  transcriptLabel: 'వాయిస్ నుండి టెక్స్ట్ (ఇక్కడ సరిచేయవచ్చు లేదా టైప్ చేయవచ్చు)',
  transcriptPlaceholder:
    'ఉదా: "గుంటూరులో 500 కిలోల టమాటా గ్రేడ్ A, 1 రోజు ఆగి, వ్యాపారి కిలోకు {price} {cur} అడిగాడు"',
  confirmTitle: 'తీసుకున్న ఆఫర్ వివరాలను నిర్ధారించండి లేదా సవరించండి',
  defaultParseNote: 'పోల్చే ముందు క్రింది ప్రతి వివరాలను సరిచూసి నిర్ధారించండి.',
  cropLabel: 'పంట / కూరగాయ',
  customCropLabel: 'ఇతర పంట పేరు',
  quantityLabel: 'పరిమాణం',
  gradeLabel: 'నాణ్యత / గ్రేడ్',
  locationLabel: 'ప్రాంతం',
  waitDaysLabel: 'వేచి ఉండే సమయం (రోజులు)',
  offeredPriceLabel: 'వ్యాపారి ఆఫర్ ధర',
  hideBtn: 'దాచు',
  compareBtn: 'నిర్ధారించి ఆఫర్ పోల్చండి',
  comparingBtn: 'పోలుస్తోంది...',
  readAloudBtn: 'చదివి వినిపించు',
  stopReadingBtn: 'చదవడం ఆపు',
  traderCardTitle: 'వ్యాపారి ఆఫర్ (పొలం వద్ద)',
  grossLabel: 'మొత్తం ఆదాయం',
  transportLabel: 'రవాణా',
  storageHandlingLabel: 'నిల్వ + హ్యాండ్లింగ్',
  spoilageLabel: 'చెడిపోయే నష్టం',
  offerVsRunnerLabel: '#2 తో పోలిస్తే ఆఫర్',
  distanceLabel: 'దూరం',
  sourceLabel: 'మూలం',
  waitShort: 'వేచి',
  verdictBetter: 'ఉత్తమ మార్కెట్ కంటే వ్యాపారి ఆఫర్‌లో {amount} ఎక్కువ మిగులుతుంది',
  verdictWorse: 'ఉత్తమ మార్కెట్ కంటే వ్యాపారి ఆఫర్‌లో {amount} తక్కువ మిగులుతుంది',
  verdictEqual: 'అన్ని ఖర్చుల తర్వాత వ్యాపారి ఆఫర్ ఉత్తమ మార్కెట్‌కు దాదాపు సమానం',
  aiCaption: 'Gemini వివరణ (లెక్కలు కోడ్‌లో చేయబడ్డాయి)',
  refreshAiLangBtn: '{lang} లో వివరించండి',
  micUnsupported:
    'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. దయచేసి క్రింది బాక్స్‌లో టైప్ చేయండి.',
  micDenied:
    'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో మైక్రోఫోన్ అనుమతించండి లేదా క్రింది బాక్స్‌లో టైప్ చేయండి.',
  micNotFound: 'మైక్రోఫోన్ కనుగొనబడలేదు. దయచేసి క్రింది బాక్స్‌లో టైప్ చేయండి.',
  micNoSpeech: 'మాట వినిపించలేదు. మళ్ళీ మైక్ నొక్కండి లేదా టైప్ చేయండి.',
  micUnclear: 'వాయిస్ స్పష్టంగా రాలేదు. మళ్ళీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
  micStartFailed: 'వాయిస్ ఇన్‌పుట్ ప్రారంభం కాలేదు. దయచేసి టైప్ చేయండి.',
  speechCaptured: 'మాట రికార్డయింది. క్రింది వివరాలను సరిచూడండి లేదా "ఆఫర్ విశ్లేషించండి" నొక్కండి.',
  ttsUnsupported: 'ఈ బ్రౌజర్‌లో చదివి వినిపించే సదుపాయం లేదు. పూర్తి సమాధానం క్రింద టెక్స్ట్‌గా ఉంది.',
  ttsDefaultVoice: 'మీ డివైజ్‌లో {lang} వాయిస్ లేదు; డిఫాల్ట్ వాయిస్ ఉపయోగిస్తోంది.',
  ttsError: 'ఈ డివైజ్‌లో ఆడియో ప్లే కాలేదు. పూర్తి వివరాలు క్రింద ఉన్నాయి.',
  errMissingTranscript: 'ముందుగా పంట, పరిమాణం, గ్రేడ్, ప్రాంతం, రోజులు మరియు వ్యాపారి ధర చెప్పండి లేదా టైప్ చేయండి.',
  errMissingLocation: 'పోల్చే ముందు ప్రాంతం నమోదు చేయండి.',
  errMissingCustomVeg: 'దయచేసి పంట పేరు నమోదు చేయండి.',
  errInvalidQty: 'సరైన పరిమాణం నమోదు చేయండి.',
  errInvalidPrice: '{cur} లో కిలోకు వ్యాపారి ధర నమోదు చేయండి.',
  errNegativeWait: 'వేచి ఉండే రోజులు రుణాత్మకంగా ఉండకూడదు.',
  errParseFallback: 'దయచేసి క్రింది వివరాలను మాన్యువల్‌గా సరిచూడండి.',
  errCompareFailed: 'ఈ వ్యాపారి ఆఫర్‌ను పోల్చలేకపోయాము.',
  errNetwork: 'సర్వర్‌ను సంప్రదించడంలో నెట్‌వర్క్ లోపం.',
};

const hi: OfferTranslationDict = {
  navLabel: 'ऑफ़र जांच',
  title: 'इस मंडी ऑफ़र की जांच करें',
  subtitlePrefix:
    'अपनी फसल, मात्रा, ग्रेड, स्थान, रुकने के दिन और व्यापारी का दिया भाव बोलें या लिखें',
  autoSpeak: 'जवाब अपने आप बोलकर सुनाएं',
  speakBtn: 'व्यापारी का ऑफ़र बोलें',
  listeningLabel: 'सुन रहा है',
  interpretBtn: 'ऑफ़र समझें',
  interpretingBtn: 'समझ रहा है...',
  manualLink: 'या विवरण हाथ से भरें',
  manualNote: 'नीचे ऑफ़र का विवरण जांचें और "पुष्टि करें और तुलना करें" दबाएं।',
  transcriptLabel: 'आवाज़ से टेक्स्ट (आप यहां बदल या टाइप कर सकते हैं)',
  transcriptPlaceholder:
    'उदाहरण: "गुंटूर में 500 किलो टमाटर ग्रेड A, 1 दिन रुककर, व्यापारी ने {price} {cur} प्रति किलो दिया"',
  confirmTitle: 'निकाले गए ऑफ़र विवरण की पुष्टि या सुधार करें',
  defaultParseNote: 'तुलना करने से पहले नीचे हर विवरण की जांच और पुष्टि करें।',
  cropLabel: 'फसल / सब्ज़ी',
  customCropLabel: 'अन्य सब्ज़ी का नाम',
  quantityLabel: 'मात्रा',
  gradeLabel: 'गुणवत्ता / ग्रेड',
  locationLabel: 'स्थान',
  waitDaysLabel: 'रुकने का समय (दिन)',
  offeredPriceLabel: 'व्यापारी का भाव',
  hideBtn: 'छुपाएं',
  compareBtn: 'पुष्टि करें और ऑफ़र तुलना करें',
  comparingBtn: 'तुलना हो रही है...',
  readAloudBtn: 'बोलकर सुनाएं',
  stopReadingBtn: 'बोलना बंद करें',
  traderCardTitle: 'व्यापारी ऑफ़र (खेत पर)',
  grossLabel: 'कुल बिक्री',
  transportLabel: 'परिवहन',
  storageHandlingLabel: 'भंडारण + हैंडलिंग',
  spoilageLabel: 'खराबी नुकसान',
  offerVsRunnerLabel: '#2 की तुलना में ऑफ़र',
  distanceLabel: 'दूरी',
  sourceLabel: 'स्रोत',
  waitShort: 'रुकें',
  verdictBetter: 'सर्वोत्तम मंडी से व्यापारी ऑफ़र में आपको {amount} अधिक मिलते हैं',
  verdictWorse: 'सर्वोत्तम मंडी से व्यापारी ऑफ़र में आपको {amount} कम मिलते हैं',
  verdictEqual: 'सभी खर्चों के बाद व्यापारी ऑफ़र सर्वोत्तम मंडी के लगभग बराबर है',
  aiCaption: 'Gemini व्याख्या (गणना कोड द्वारा की गई)',
  refreshAiLangBtn: '{lang} में समझाएं',
  micUnsupported: 'इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया नीचे बॉक्स में टाइप करें।',
  micDenied:
    'माइक्रोफ़ोन की अनुमति अस्वीकार कर दी गई। ब्राउज़र सेटिंग्स में अनुमति दें या नीचे ऑफ़र टाइप करें।',
  micNotFound: 'कोई माइक्रोफ़ोन नहीं मिला। कृपया नीचे बॉक्स में टाइप करें।',
  micNoSpeech: 'कोई आवाज़ नहीं सुनी गई। दोबारा माइक दबाएं या नीचे टाइप करें।',
  micUnclear: 'आवाज़ साफ़ नहीं थी। दोबारा कोशिश करें या नीचे टाइप करें।',
  micStartFailed: 'वॉइस इनपुट शुरू नहीं हो सका। कृपया नीचे टाइप करें।',
  speechCaptured: 'आवाज़ दर्ज हुई। विवरण जांचें या "ऑफ़र समझें" दबाएं।',
  ttsUnsupported: 'इस ब्राउज़र में बोलकर सुनाने की सुविधा नहीं है। पूरा जवाब नीचे लिखा है।',
  ttsDefaultVoice: 'आपके डिवाइस में {lang} आवाज़ नहीं है; डिफ़ॉल्ट आवाज़ उपयोग की जा रही है।',
  ttsError: 'इस डिवाइस पर आवाज़ नहीं चल सकी। पूरा जवाब नीचे दिखाई दे रहा है।',
  errMissingTranscript: 'पहले फसल, मात्रा, ग्रेड, स्थान, दिन और व्यापारी का भाव बोलें या लिखें।',
  errMissingLocation: 'तुलना से पहले स्थान दर्ज करें।',
  errMissingCustomVeg: 'कृपया अन्य सब्ज़ी का नाम दर्ज करें।',
  errInvalidQty: 'कृपया सही मात्रा दर्ज करें।',
  errInvalidPrice: 'कृपया {cur} में प्रति किलो व्यापारी का भाव दर्ज करें।',
  errNegativeWait: 'रुकने के दिन नकारात्मक नहीं हो सकते।',
  errParseFallback: 'कृपया नीचे निकाले गए विवरण को हाथ से जांच लें।',
  errCompareFailed: 'इस व्यापारी ऑफ़र की तुलना नहीं हो सकी।',
  errNetwork: 'तुलना करते समय नेटवर्क त्रुटि हुई।',
};

const ta: OfferTranslationDict = {
  ...en,
  navLabel: 'ஆஃபர் சரிபார்ப்பு',
  title: 'இந்த மண்டி ஆஃபரை சரிபார்க்கவும்',
  subtitlePrefix:
    'பயிர், அளவு, தரம், இடம், காத்திருக்கும் நாட்கள் மற்றும் வியாபாரி சொன்ன விலையை பேசவும் அல்லது தட்டச்சு செய்யவும்',
  autoSpeak: 'பதிலை தானாகப் படித்துக் காட்டு',
  speakBtn: 'வியாபாரி ஆஃபரை பேசுங்கள்',
  listeningLabel: 'கேட்கிறது',
  interpretBtn: 'ஆஃபரை பகுப்பாய்',
  interpretingBtn: 'பகுப்பாய்கிறது...',
  manualLink: 'அல்லது விவரங்களை கைமுறையாக உள்ளிடவும்',
  transcriptLabel: 'பேச்சில் இருந்து உரை (திருத்தலாம் அல்லது தட்டச்சு செய்யலாம்)',
  confirmTitle: 'ஆஃபர் விவரங்களை உறுதிப்படுத்தவும் அல்லது திருத்தவும்',
  cropLabel: 'பயிர் / காய்கறி',
  quantityLabel: 'அளவு',
  gradeLabel: 'தரம்',
  locationLabel: 'இடம்',
  waitDaysLabel: 'காத்திருக்கும் நாட்கள்',
  offeredPriceLabel: 'வியாபாரி விலை',
  hideBtn: 'மறை',
  compareBtn: 'உறுதிப்படுத்தி ஒப்பிடு',
  comparingBtn: 'ஒப்பிடுகிறது...',
  readAloudBtn: 'படித்துக் காட்டு',
  stopReadingBtn: 'நிறுத்து',
  traderCardTitle: 'வியாபாரி ஆஃபர் (பண்ணை வாசல்)',
  grossLabel: 'மொத்தம்',
  transportLabel: 'போக்குவரத்து',
  storageHandlingLabel: 'சேமிப்பு + கையாளுதல்',
  spoilageLabel: 'சேதம்',
  offerVsRunnerLabel: '#2 உடன் ஒப்பீடு',
  distanceLabel: 'தூரம்',
  sourceLabel: 'ஆதாரம்',
  verdictBetter: 'சிறந்த சந்தையை விட வியாபாரி ஆஃபரில் {amount} அதிகம் கிடைக்கும்',
  verdictWorse: 'சிறந்த சந்தையை விட வியாபாரி ஆஃபரில் {amount} குறைவாக கிடைக்கும்',
  verdictEqual: 'எல்லா செலவுகளுக்குப் பிறகு வியாபாரி ஆஃபர் சிறந்த சந்தைக்கு சமமானது',
  aiCaption: 'Gemini விளக்கம் (கணக்கீடு குறியீட்டில் செய்யப்பட்டது)',
  refreshAiLangBtn: '{lang} மொழியில் விளக்கு',
  micDenied: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
  micUnsupported: 'இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. கீழே தட்டச்சு செய்யவும்.',
  micNotFound: 'மைக்ரோஃபோன் கண்டறியப்படவில்லை. கீழே தட்டச்சு செய்யவும்.',
};

const kn: OfferTranslationDict = {
  ...en,
  navLabel: 'ಆಫರ್ ಪರಿಶೀಲನೆ',
  title: 'ಈ ಮಂಡಿ ಆಫರ್ ಪರಿಶೀಲಿಸಿ',
  subtitlePrefix:
    'ಬೆಳೆ, ಪ್ರಮಾಣ, ಗ್ರೇಡ್, ಸ್ಥಳ, ಕಾಯುವ ದಿನಗಳು ಮತ್ತು ವ್ಯಾಪಾರಿ ಹೇಳಿದ ಬೆಲೆಯನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ',
  autoSpeak: 'ಉತ್ತರವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಓದಿ ಹೇಳಿ',
  speakBtn: 'ವ್ಯಾಪಾರಿ ಆಫರ್ ಮಾತನಾಡಿ',
  listeningLabel: 'ಆಲಿಸುತ್ತಿದೆ',
  interpretBtn: 'ಆಫರ್ ವಿಶ್ಲೇಷಿಸಿ',
  interpretingBtn: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',
  manualLink: 'ಅಥವಾ ವಿವರಗಳನ್ನು ಕೈಯಿಂದ ನಮೂದಿಸಿ',
  transcriptLabel: 'ಮಾತಿನಿಂದ ಪಠ್ಯ (ಇಲ್ಲಿ ತಿದ್ದುಪಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಬಹುದು)',
  confirmTitle: 'ಆಫರ್ ವಿವರಗಳನ್ನು ದೃಢೀಕರಿಸಿ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
  cropLabel: 'ಬೆಳೆ / ತರಕಾರಿ',
  quantityLabel: 'ಪ್ರಮಾಣ',
  gradeLabel: 'ಗುಣಮಟ್ಟ / ಗ್ರೇಡ್',
  locationLabel: 'ಸ್ಥಳ',
  waitDaysLabel: 'ಕಾಯುವ ಸಮಯ (ದಿನಗಳು)',
  offeredPriceLabel: 'ವ್ಯಾಪಾರಿ ಬೆಲೆ',
  hideBtn: 'ಮರೆಮಾಡಿ',
  compareBtn: 'ದೃಢೀಕರಿಸಿ ಹೋಲಿಸಿ',
  comparingBtn: 'ಹೋಲಿಸುತ್ತಿದೆ...',
  readAloudBtn: 'ಓದಿ ಹೇಳಿ',
  stopReadingBtn: 'ನಿಲ್ಲಿಸಿ',
  traderCardTitle: 'ವ್ಯಾಪಾರಿ ಆಫರ್ (ಹೊಲದ ಬಳಿ)',
  grossLabel: 'ಒಟ್ಟು',
  transportLabel: 'ಸಾರಿಗೆ',
  storageHandlingLabel: 'ಶೇಖರಣೆ + ನಿರ್ವಹಣೆ',
  spoilageLabel: 'ಹಾಳಾಗುವಿಕೆ',
  offerVsRunnerLabel: '#2 ಹೋಲಿಕೆ',
  distanceLabel: 'ದೂರ',
  sourceLabel: 'ಮೂಲ',
  verdictBetter: 'ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆಗಿಂತ ವ್ಯಾಪಾರಿ ಆಫರ್‌ನಲ್ಲಿ {amount} ಹೆಚ್ಚು ಸಿಗುತ್ತದೆ',
  verdictWorse: 'ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆಗಿಂತ ವ್ಯಾಪಾರಿ ಆಫರ್‌ನಲ್ಲಿ {amount} ಕಡಿಮೆ ಸಿಗುತ್ತದೆ',
  verdictEqual: 'ಎಲ್ಲಾ ವೆಚ್ಚಗಳ ನಂತರ ವ್ಯಾಪಾರಿ ಆಫರ್ ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆಗೆ ಸಮವಾಗಿದೆ',
  aiCaption: 'Gemini ವಿವರಣೆ (ಲೆಕ್ಕಾಚಾರ ಕೋಡ್‌ನಲ್ಲಿದೆ)',
  refreshAiLangBtn: '{lang} ನಲ್ಲಿ ವಿವರಿಸಿ',
  micDenied: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
  micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
  micNotFound: 'ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
};

const ml: OfferTranslationDict = {
  ...en,
  navLabel: 'ഓഫർ പരിശോധന',
  title: 'ഈ മണ്ടി ഓഫർ പരിശോധിക്കുക',
  subtitlePrefix:
    'വിള, അളവ്, ഗ്രേഡ്, സ്ഥലം, കാത്തിരിപ്പ് ദിവസങ്ങൾ, വ്യാപാരി നൽകിയ വില എന്നിവ പറയുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക',
  autoSpeak: 'മറുപടി സ്വയം വായിച്ചു കേൾപ്പിക്കുക',
  speakBtn: 'വ്യാപാരി ഓഫർ പറയുക',
  listeningLabel: 'കേൾക്കുന്നു',
  interpretBtn: 'ഓഫർ വിശകലനം ചെയ്യുക',
  interpretingBtn: 'വിശകലനം ചെയ്യുന്നു...',
  manualLink: 'അല്ലെങ്കിൽ വിവരങ്ങൾ കൈകൊണ്ട് നൽകുക',
  transcriptLabel: 'സംഭാഷണത്തിൽ നിന്ന് ടെക്സ്റ്റ് (തിരുത്താം അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യാം)',
  confirmTitle: 'ഓഫർ വിവരങ്ങൾ ഉറപ്പാക്കുകയോ തിരുത്തുകയോ ചെയ്യുക',
  cropLabel: 'വിള / പച്ചക്കറി',
  quantityLabel: 'അളവ്',
  gradeLabel: 'ഗുണനിലവാരം / ഗ്രേഡ്',
  locationLabel: 'സ്ഥലം',
  waitDaysLabel: 'കാത്തിരിപ്പ് സമയം (ദിവസം)',
  offeredPriceLabel: 'വ്യാപാരി വില',
  hideBtn: 'മറയ്ക്കുക',
  compareBtn: 'ഉറപ്പാക്കി താരതമ്യം ചെയ്യുക',
  comparingBtn: 'താരതമ്യം ചെയ്യുന്നു...',
  readAloudBtn: 'വായിച്ചു കേൾപ്പിക്കുക',
  stopReadingBtn: 'നിർത്തുക',
  traderCardTitle: 'വ്യാപാരി ഓഫർ (ഫാം ഗേറ്റ്)',
  verdictBetter: 'മികച്ച വിപണിയേക്കാൾ വ്യാപാരി ഓഫറിൽ {amount} കൂടുതൽ ലഭിക്കും',
  verdictWorse: 'മികച്ച വിപണിയേക്കാൾ വ്യാപാരി ഓഫറിൽ {amount} കുറവ് ലഭിക്കും',
  verdictEqual: 'എല്ലാ ചെലവുകൾക്കും ശേഷം വ്യാപാരി ഓഫർ മികച്ച വിപണിക്ക് തുല്യമാണ്',
  aiCaption: 'Gemini വിശദീകരണം (കണക്ക് കോഡിൽ ചെയ്തു)',
  refreshAiLangBtn: '{lang} ഭാഷയിൽ വിശദീകരിക്കുക',
  micDenied: 'മൈക്രോഫോൺ അനുമതി നിഷേധിച്ചു. ബ്രൗസർ സെറ്റിംഗ്സിൽ അനുമതി നൽകുക അല്ലെങ്കിൽ താഴെ ടൈപ്പ് ചെയ്യുക.',
  micUnsupported: 'ഈ ബ്രൗസറിൽ വോയ്സ് ഇൻപുട്ട് പിന്തുണയില്ല. താഴെ ടൈപ്പ് ചെയ്യുക.',
};

const mr: OfferTranslationDict = {
  ...en,
  navLabel: 'ऑफर तपासणी',
  title: 'ही मंडी ऑफर तपासा',
  subtitlePrefix:
    'पीक, प्रमाण, ग्रेड, ठिकाण, थांबण्याचे दिवस आणि व्यापाऱ्याचा भाव बोला किंवा टाइप करा',
  autoSpeak: 'उत्तर आपोआप वाचून दाखवा',
  speakBtn: 'व्यापाऱ्याची ऑफर बोला',
  listeningLabel: 'ऐकत आहे',
  interpretBtn: 'ऑफर समजून घ्या',
  interpretingBtn: 'तपासत आहे...',
  manualLink: 'किंवा तपशील हाताने भरा',
  transcriptLabel: 'आवाजाचा मजकूर (येथे बदलू किंवा टाइप करू शकता)',
  confirmTitle: 'ऑफरचा तपशील तपासून निश्चित करा',
  cropLabel: 'पीक / भाजीपाला',
  quantityLabel: 'प्रमाण',
  gradeLabel: 'दर्जा / ग्रेड',
  locationLabel: 'ठिकाण',
  waitDaysLabel: 'थांबण्याचा कालावधी (दिवस)',
  offeredPriceLabel: 'व्यापाऱ्याचा भाव',
  hideBtn: 'लपवा',
  compareBtn: 'निश्चित करा आणि तुलना करा',
  comparingBtn: 'तुलना करत आहे...',
  readAloudBtn: 'वाचून दाखवा',
  stopReadingBtn: 'थांबवा',
  traderCardTitle: 'व्यापारी ऑफर (शेतावर)',
  verdictBetter: 'सर्वोत्तम बाजारापेक्षा व्यापारी ऑफरमध्ये {amount} जास्त मिळतात',
  verdictWorse: 'सर्वोत्तम बाजारापेक्षा व्यापारी ऑफरमध्ये {amount} कमी मिळतात',
  verdictEqual: 'सर्व खर्चांनंतर व्यापारी ऑफर सर्वोत्तम बाजाराच्या जवळपास समान आहे',
  aiCaption: 'Gemini स्पष्टीकरण (गणना कोडद्वारे)',
  refreshAiLangBtn: '{lang} मध्ये समजावून सांगा',
  micDenied: 'मायक्रोफोनची परवानगी नाकारली आहे. ब्राउझर सेटिंग्जमध्ये परवानगी द्या किंवा खाली टाइप करा.',
  micUnsupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही. कृपया खाली टाइप करा.',
};

const bn: OfferTranslationDict = {
  ...en,
  navLabel: 'অফার যাচাই',
  title: 'এই মান্ডি অফারটি যাচাই করুন',
  subtitlePrefix:
    'ফসল, পরিমাণ, গ্রেড, স্থান, অপেক্ষার দিন এবং ব্যবসায়ীর দেওয়া দাম বলুন বা লিখুন',
  autoSpeak: 'উত্তর স্বয়ংক্রিয়ভাবে পড়ে শোনান',
  speakBtn: 'ব্যবসায়ীর অফার বলুন',
  listeningLabel: 'শুনছে',
  interpretBtn: 'অফার বিশ্লেষণ করুন',
  interpretingBtn: 'বিশ্লেষণ হচ্ছে...',
  manualLink: 'অথবা তথ্য হাতে লিখুন',
  transcriptLabel: 'কণ্ঠ থেকে লেখা (এখানে পরিবর্তন বা টাইপ করতে পারেন)',
  confirmTitle: 'অফারের তথ্য নিশ্চিত বা সম্পাদনা করুন',
  cropLabel: 'ফসল / সবজি',
  quantityLabel: 'পরিমাণ',
  gradeLabel: 'মান / গ্রেড',
  locationLabel: 'স্থান',
  waitDaysLabel: 'অপেক্ষার সময় (দিন)',
  offeredPriceLabel: 'ব্যবসায়ীর দাম',
  hideBtn: 'লুকান',
  compareBtn: 'নিশ্চিত ও তুলনা করুন',
  comparingBtn: 'তুলনা হচ্ছে...',
  readAloudBtn: 'পড়ে শোনান',
  stopReadingBtn: 'থামান',
  traderCardTitle: 'ব্যবসায়ীর অফার (খামার থেকে)',
  verdictBetter: 'সেরা বাজারের চেয়ে ব্যবসায়ীর অফারে {amount} বেশি থাকে',
  verdictWorse: 'সেরা বাজারের চেয়ে ব্যবসায়ীর অফারে {amount} কম থাকে',
  verdictEqual: 'সব খরচের পর ব্যবসায়ীর অফার সেরা বাজারের প্রায় সমান',
  aiCaption: 'Gemini ব্যাখ্যা (হিসাব কোডে করা হয়েছে)',
  refreshAiLangBtn: '{lang} ভাষায় ব্যাখ্যা করুন',
  micDenied: 'মাইক্রোফোনের অনুমতি দেওয়া হয়নি। ব্রাউজার সেটিংস থেকে অনুমতি দিন অথবা নিচে টাইপ করুন।',
  micUnsupported: 'এই ব্রাউজারে ভয়েস ইনপুট নেই। নিচে টাইপ করুন।',
};

const ur: OfferTranslationDict = {
  ...en,
  navLabel: 'پیشکش جانچ',
  title: 'اس منڈی پیشکش کی جانچ کریں',
  subtitlePrefix:
    'اپنی فصل، مقدار، گریڈ، جگہ، انتظار کے دن اور بیوپاری کی پیش کردہ قیمت بولیں یا لکھیں',
  autoSpeak: 'جواب خود بخود پڑھ کر سنائیں',
  speakBtn: 'بیوپاری کی پیشکش بولیں',
  listeningLabel: 'سن رہا ہے',
  interpretBtn: 'پیشکش سمجھیں',
  interpretingBtn: 'سمجھ رہا ہے...',
  manualLink: 'یا تفصیلات خود درج کریں',
  transcriptLabel: 'آواز سے متن (آپ یہاں ترمیم یا ٹائپ کر سکتے ہیں)',
  confirmTitle: 'تفصیلات کی تصدیق یا ترمیم کریں',
  cropLabel: 'فصل / سبزی',
  quantityLabel: 'مقدار',
  gradeLabel: 'معیار / گریڈ',
  locationLabel: 'مقام',
  waitDaysLabel: 'انتظار کے دن',
  offeredPriceLabel: 'بیوپاری کی قیمت',
  hideBtn: 'چھپائیں',
  compareBtn: 'تصدیق اور موازنہ کریں',
  comparingBtn: 'موازنہ ہو رہا ہے...',
  readAloudBtn: 'پڑھ کر سنائیں',
  stopReadingBtn: 'روکیں',
  traderCardTitle: 'بیوپاری کی پیشکش (کھیت پر)',
  verdictBetter: 'بہترین منڈی سے بیوپاری کی پیشکش میں {amount} زیادہ بچتے ہیں',
  verdictWorse: 'بہترین منڈی سے بیوپاری کی پیشکش میں {amount} کم بچتے ہیں',
  verdictEqual: 'تمام اخراجات کے بعد بیوپاری کی پیشکش بہترین منڈی کے برابر ہے',
  aiCaption: 'Gemini وضاحت (حساب کوڈ میں کیا گیا)',
  refreshAiLangBtn: '{lang} میں وضاحت کریں',
  micDenied: 'مائیکروفون کی اجازت نہیں دی گئی۔ براؤزر سیٹنگز میں اجازت دیں یا نیچے ٹائپ کریں۔',
  micUnsupported: 'اس براؤزر میں وائس ان پٹ دستیاب نہیں ہے۔ نیچے ٹائپ کریں۔',
};

const gu: OfferTranslationDict = {
  ...en,
  navLabel: 'ઓફર તપાસ',
  title: 'આ મંડી ઓફર તપાસો',
  subtitlePrefix:
    'તમારો પાક, જથ્થો, ગ્રેડ, સ્થળ, રાહ જોવાના દિવસો અને વેપારીનો ભાવ બોલો અથવા લખો',
  autoSpeak: 'જવાબ આપમેળે વાંચીને સંભળાવો',
  speakBtn: 'વેપારીની ઓફર બોલો',
  listeningLabel: 'સાંભળી રહ્યું છે',
  interpretBtn: 'ઓફર સમજો',
  compareBtn: 'ખાતરી કરી સરખાવો',
  readAloudBtn: 'વાંચી સંભળાવો',
  stopReadingBtn: 'બંધ કરો',
  traderCardTitle: 'વેપારી ઓફર (ખેતર પર)',
  verdictBetter: 'શ્રેષ્ઠ બજાર કરતાં વેપારી ઓફરમાં {amount} વધુ મળે છે',
  verdictWorse: 'શ્રેષ્ઠ બજાર કરતાં વેપારી ઓફરમાં {amount} ઓછા મળે છે',
  aiCaption: 'Gemini સમજૂતી (ગણતરી કોડમાં થઈ છે)',
  refreshAiLangBtn: '{lang} માં સમજાવો',
  micDenied: 'માઇક્રોફોનની પરવાનગી નકારવામાં આવી છે. બ્રાઉઝર સેટિંગ્સમાં પરવાનગી આપો અથવા નીચે ટાઇપ કરો.',
};

const pa: OfferTranslationDict = {
  ...en,
  navLabel: 'ਆਫ਼ਰ ਜਾਂਚ',
  title: 'ਇਸ ਮੰਡੀ ਆਫ਼ਰ ਦੀ ਜਾਂਚ ਕਰੋ',
  subtitlePrefix:
    'ਆਪਣੀ ਫ਼ਸਲ, ਮਾਤਰਾ, ਗ੍ਰੇਡ, ਥਾਂ, ਉਡੀਕ ਦੇ ਦਿਨ ਅਤੇ ਵਪਾਰੀ ਦਾ ਭਾਅ ਬੋਲੋ ਜਾਂ ਲਿਖੋ',
  autoSpeak: 'ਜਵਾਬ ਆਪਣੇ ਆਪ ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ',
  speakBtn: 'ਵਪਾਰੀ ਦਾ ਆਫ਼ਰ ਬੋਲੋ',
  listeningLabel: 'ਸੁਣ ਰਿਹਾ ਹੈ',
  interpretBtn: 'ਆਫ਼ਰ ਸਮਝੋ',
  compareBtn: 'ਪੁਸ਼ਟੀ ਕਰਕੇ ਤੁਲਨਾ ਕਰੋ',
  readAloudBtn: 'ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ',
  stopReadingBtn: 'ਰੋਕੋ',
  traderCardTitle: 'ਵਪਾਰੀ ਆਫ਼ਰ (ਖੇਤ ਤੇ)',
  verdictBetter: 'ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀ ਨਾਲੋਂ ਵਪਾਰੀ ਆਫ਼ਰ ਵਿੱਚ {amount} ਵੱਧ ਮਿਲਦੇ ਹਨ',
  verdictWorse: 'ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀ ਨਾਲੋਂ ਵਪਾਰੀ ਆਫ਼ਰ ਵਿੱਚ {amount} ਘੱਟ ਮਿਲਦੇ ਹਨ',
  aiCaption: 'Gemini ਵਿਆਖਿਆ (ਹਿਸਾਬ ਕੋਡ ਵਿੱਚ ਕੀਤਾ ਗਿਆ)',
  refreshAiLangBtn: '{lang} ਵਿੱਚ ਸਮਝਾਓ',
  micDenied: 'ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਇਜਾਜ਼ਤ ਦਿਓ ਜਾਂ ਹੇਠਾਂ ਟਾਈਪ ਕਰੋ।',
};

const es: OfferTranslationDict = {
  ...en,
  navLabel: 'Revisar Oferta',
  title: 'Revisa Esta Oferta del Mercado',
  subtitlePrefix:
    'Habla o escribe tu cultivo, cantidad, calidad, ubicación, días de espera y precio ofrecido',
  autoSpeak: 'Leer respuesta automáticamente',
  speakBtn: 'Hablar Oferta',
  listeningLabel: 'Escuchando',
  interpretBtn: 'Interpretar Oferta',
  interpretingBtn: 'Interpretando...',
  manualLink: 'O ingresar detalles manualmente',
  transcriptLabel: 'Transcripción de voz (puedes editar o escribir aquí)',
  confirmTitle: 'Confirma o edita los detalles extraídos',
  cropLabel: 'Cultivo / Verdura',
  quantityLabel: 'Cantidad',
  gradeLabel: 'Calidad / Grado',
  locationLabel: 'Ubicación',
  waitDaysLabel: 'Días de espera',
  offeredPriceLabel: 'Precio Ofrecido',
  hideBtn: 'Ocultar',
  compareBtn: 'Confirmar y Comparar Oferta',
  comparingBtn: 'Comparando...',
  readAloudBtn: 'Leer en Voz Alta',
  stopReadingBtn: 'Detener Lectura',
  traderCardTitle: 'Oferta del Comerciante',
  verdictBetter: 'La oferta deja {amount} MÁS que el mejor mercado',
  verdictWorse: 'La oferta deja {amount} MENOS que el mejor mercado',
  verdictEqual: 'La oferta es similar al mejor mercado tras los costos',
  aiCaption: 'Explicación Gemini (cálculo hecho en código)',
  refreshAiLangBtn: 'Explicar en {lang}',
  micDenied: 'Se denegó el permiso del micrófono. Permítelo en tu navegador o escribe abajo.',
};

const fr: OfferTranslationDict = {
  ...en,
  navLabel: 'Vérifier Offre',
  title: 'Vérifier Cette Offre de Marché',
  subtitlePrefix:
    'Dites ou saisissez votre culture, quantité, qualité, lieu, jours d’attente et prix proposé',
  autoSpeak: 'Lire la réponse automatiquement',
  speakBtn: 'Dicter l’Offre',
  listeningLabel: 'Écoute en cours',
  interpretBtn: 'Interpréter l’Offre',
  interpretingBtn: 'Interprétation...',
  manualLink: 'Ou saisir les détails manuellement',
  transcriptLabel: 'Transcription vocale (modifiable)',
  confirmTitle: 'Confirmez ou modifiez les détails extraits',
  cropLabel: 'Culture / Légume',
  quantityLabel: 'Quantité',
  gradeLabel: 'Qualité / Grade',
  locationLabel: 'Lieu',
  waitDaysLabel: 'Attente (jours)',
  offeredPriceLabel: 'Prix Proposé',
  hideBtn: 'Masquer',
  compareBtn: 'Confirmer et Comparer',
  comparingBtn: 'Comparaison...',
  readAloudBtn: 'Lire à Haute Voix',
  stopReadingBtn: 'Arrêter',
  traderCardTitle: 'Offre du Négociant',
  verdictBetter: 'L’offre vous laisse {amount} de PLUS que le meilleur marché',
  verdictWorse: 'L’offre vous laisse {amount} de MOINS que le meilleur marché',
  verdictEqual: 'L’offre est proche du meilleur marché après les frais',
  aiCaption: 'Explication Gemini (calculs faits en code)',
  refreshAiLangBtn: 'Expliquer en {lang}',
  micDenied: 'Accès au micro refusé. Autorisez le micro dans le navigateur ou tapez ci-dessous.',
};

const ar: OfferTranslationDict = {
  ...en,
  navLabel: 'فحص العرض',
  title: 'تحقق من عرض السوق هذا',
  subtitlePrefix:
    'تحدث أو اكتب المحصول والكمية والدرجة والموقع وأيام الانتظار والسعر المعروض',
  autoSpeak: 'قراءة الرد تلقائياً',
  speakBtn: 'تحدث بعرض التاجر',
  listeningLabel: 'جارٍ الاستماع',
  interpretBtn: 'تفسير العرض',
  interpretingBtn: 'جارٍ التفسير...',
  manualLink: 'أو أدخل التفاصيل يدوياً',
  transcriptLabel: 'النص المحول من الصوت (يمكنك التعديل أو الكتابة هنا)',
  confirmTitle: 'تأكيد أو تعديل التفاصيل المستخرجة',
  cropLabel: 'المحصول / الخضار',
  quantityLabel: 'الكمية',
  gradeLabel: 'الجودة / الدرجة',
  locationLabel: 'الموقع',
  waitDaysLabel: 'مدة الانتظار (أيام)',
  offeredPriceLabel: 'سعر التاجر',
  hideBtn: 'إخفاء',
  compareBtn: 'تأكيد ومقارنة العرض',
  comparingBtn: 'جارٍ المقارنة...',
  readAloudBtn: 'قراءة بصوت عالٍ',
  stopReadingBtn: 'إيقاف القراءة',
  traderCardTitle: 'عرض التاجر (من المزرعة)',
  verdictBetter: 'يترك لك عرض التاجر {amount} أكثر من أفضل سوق',
  verdictWorse: 'يترك لك عرض التاجر {amount} أقل من أفضل سوق',
  verdictEqual: 'عرض التاجر يساوي تقريباً أفضل سوق بعد جميع التكاليف',
  aiCaption: 'شرح Gemini (الحسابات منفذة برمجياً)',
  refreshAiLangBtn: 'اشرح بـ {lang}',
  micDenied: 'تم رفض إذن الميكروفون. اسمح بالوصول في إعدادات المتصفح أو اكتب العرض أدناه.',
};

const OFFER_BASE: Partial<Record<LanguageCode, OfferTranslationDict>> = {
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
  es,
  fr,
  ar,
};

export function getOfferTranslation(lang: LanguageCode): OfferTranslationDict {
  return OFFER_BASE[lang] ?? en;
}

export function formatOfferTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}
