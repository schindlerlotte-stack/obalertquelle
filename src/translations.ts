export interface LanguageContent {
  disclaimer: string;
  tapToSpeak: string;
  recordingActive: string;
  snapPhoto: string;
  photoAttached: string;
  removePhoto: string;
  analyzeBtn: string;
  analyzingText: string;
  startNewBtn: string;
  backBtn: string;
  errorTitle: string;
  speakAgain: string;
  welcomeGuide: string;

  // Ultra-simple labels
  urgentAlert: string;
  monitorAlert: string;
  routineAlert: string;

  // Simple Symptom Selector Names
  symptomBleeding: string;
  symptomSwelling: string;
  symptomHeadache: string;
  symptomBaby: string;
  symptomWater: string;
  appExplanation: string;
  trySampleBtn: string;

  // Fully localized workflow texts
  voiceTypingUnavailable: string;
  patientSymptomLabel: string;
  textareaPlaceholder: string;
  reviewAndEdit: string;
  orTapGraphics: string;
  tapToIncludeAlerts: string;
  presetWarningTTS: string;
  supportivePhotoAttachment: string;
  photoCaptureTTS: string;
}

export const LANGUAGES: Record<string, { label: string; initial: string; badgeColor: string; code: string; flag: string }> = {
  en: { label: "English", initial: "EN", badgeColor: "bg-[#E1DDF6] text-[#4D3960]", code: "en-US", flag: "🇬🇧" },
  hi: { label: "हिन्दी", initial: "HI", badgeColor: "bg-[#F2D7E0] text-[#6E3547]", code: "hi-IN", flag: "🇮🇳" },
  sw: { label: "Kiswahili", initial: "SW", badgeColor: "bg-[#D6E6ED] text-[#294B5E]", code: "sw-KE", flag: "🇰🇪" },
  es: { label: "Español", initial: "ES", badgeColor: "bg-[#F3E7D3] text-[#664C2E]", code: "es-ES", flag: "🇪🇸" },
  fr: { label: "Français", initial: "FR", badgeColor: "bg-[#D6EFE5] text-[#245D48]", code: "fr-FR", flag: "🇫🇷" },
  pt: { label: "Português", initial: "PT", badgeColor: "bg-[#ECD6EF] text-[#55275F]", code: "pt-PT", flag: "🇵🇹" },
  bn: { label: "বাংলা", initial: "BN", badgeColor: "bg-[#F5D5D5] text-[#692929]", code: "bn-BD", flag: "🇧🇩" },
  ar: { label: "العربية", initial: "AR", badgeColor: "bg-[#DBEED6] text-[#264D21]", code: "ar-AE", flag: "🇸🇦" },
  te: { label: "తెలుగు", initial: "TE", badgeColor: "bg-[#D6E9ED] text-[#21434D]", code: "te-IN", flag: "🇮🇳" },
  vi: { label: "Tiếng Việt", initial: "VI", badgeColor: "bg-[#F5F1D5] text-[#5F5421]", code: "vi-VN", flag: "🇻🇳" },
  tr: { label: "Türkçe", initial: "TR", badgeColor: "bg-[#F3DBE6] text-[#642646]", code: "tr-TR", flag: "🇹🇷" },
  ur: { label: "اردو", initial: "UR", badgeColor: "bg-[#EEDFD6] text-[#693E25]", code: "ur-PK", flag: "🇵🇰" },
  mr: { label: "मराठी", initial: "MR", badgeColor: "bg-[#E5D6EF] text-[#55275F]", code: "mr-IN", flag: "🇮🇳" },
  ta: { label: "தமிழ்", initial: "TA", badgeColor: "bg-[#EAF3D3] text-[#415321]", code: "ta-IN", flag: "🇮🇳" },
  ha: { label: "Hausa", initial: "HA", badgeColor: "bg-[#F5EAD5] text-[#5A4621]", code: "ha-NG", flag: "🇳🇬" }
};

export const TRANSLATIONS: Record<string, LanguageContent> = {
  en: {
    disclaimer: "Maternal Triage Tool - For training and assistance only. Always seek direct immediate clinic care.",
    tapToSpeak: "TAP AND DESCRIBE SYMPTOMS",
    recordingActive: "LISTENING CLOSELY... SPEAK NOW",
    snapPhoto: "SNAP SIGNAL PHOTO",
    photoAttached: "PHOTO LOADED SUCCESSFULLY",
    removePhoto: "Clear Photo",
    analyzeBtn: "CHECK HEALTH STATUS NOW",
    analyzingText: "Analyzing maternal signs...",
    startNewBtn: "CHECK NEXT PATIENT",
    backBtn: "Go Back",
    errorTitle: "Evaluation failed. Please speak clearly or describe more details.",
    speakAgain: "Hear Audio Advice again",
    welcomeGuide: "Welcome. Tap the circle to speak symptoms, or click to add an illustrative photo of danger signs.",
    urgentAlert: "REFER URGENTLY TO HOSPITAL NOW!",
    monitorAlert: "VISIT CLINIC FOR DETAILED CHECKUP!",
    routineAlert: "PREGNANCY STABLE & STATUS NORMAL",
    symptomBleeding: "Bleeding or Spotting",
    symptomSwelling: "Swollen Feet, Legs, or Face",
    symptomHeadache: "Severe Headache or Blurry Vision",
    symptomBaby: "Baby Not Moving",
    symptomWater: "Water Broken or Leaking",
    appExplanation: "This app screens pregnancy danger signs for emergency triage. Tap the microphone to record or click 'Try a sample' above the text area.",
    trySampleBtn: "Try a sample ✨",
    voiceTypingUnavailable: "Voice typing unavailable - please use keyboard input below",
    patientSymptomLabel: "Patient Clinical Symptom text description:",
    textareaPlaceholder: "Type, edit, or append patient warning signs here directly. Review transcribed text carefully...",
    reviewAndEdit: "Please review and make edits above before continuing",
    orTapGraphics: "OR QUICKLY TAP RELEVANT GRAPHICS",
    tapToIncludeAlerts: "TAP TO INCLUDE THESE STANDARD MATERNAL ALERTS:",
    presetWarningTTS: "Tap to include these standard maternal danger alerts: Bleeding or Spotting, Swollen Feet, Legs or Face, Severe Headache or Blurry Vision, Baby Not Moving, and Water Broken or Leaking.",
    supportivePhotoAttachment: "SUPPORTIVE CLINICAL PHOTO ATTACHMENT:",
    photoCaptureTTS: "Draw clinical support by optionally attaching an illustrative photo of danger symptoms such as swelling, rash, eyes, or pale skin."
  },
  hi: {
    disclaimer: "गर्भवती सलाह टूल - केवल प्रशिक्षण हेतु। आपातकाल में तुरंत चिकित्सक से परामर्श लें।",
    tapToSpeak: "निशान दबाएँ और लक्षण बोलें",
    recordingActive: "आवाज़ सुनी जा रही है... कृपया बोलें",
    snapPhoto: "लक्षण की फोटो खींचें",
    photoAttached: "स्वास्थ्य फोटो लोड हो गयी है",
    removePhoto: "फोटो हटाएं",
    analyzeBtn: "स्वास्थ्य की तुरंत जांच करें",
    analyzingText: "खतरे के लक्षण परखे जा रहे हैं...",
    startNewBtn: "अगले मरीज की जांच शुरू करें",
    backBtn: "पीछे जाएं",
    errorTitle: "जांच असफल रही। कृपया स्पष्ट व विस्तार से बताएं।",
    speakAgain: "सलाह आडियो दोबारा सुनें",
    welcomeGuide: "स्वागत है। बटन दबाकर गर्भवती के लक्षण स्पष्ट बोलें, या सूजन की फोटो खींचे।",
    urgentAlert: "अस्पताल तुरंत रेफर करें!",
    monitorAlert: "नजदीकी स्वास्थ्य केंद्र में जांच कराएं!",
    routineAlert: "गर्भावस्था पूरी तरह से स्वस्थ व सुरक्षित है",
    symptomBleeding: "रक्त या लाल पानी बहना",
    symptomSwelling: "पैर, हाथ या चेहरे पर सूजन",
    symptomHeadache: "गंभीर सिरदर्द या धुंधला दिखना",
    symptomBaby: "शिशु की हलचल बंद होना",
    symptomWater: "प्रसव पूर्व योनि से पानी छूटना",
    appExplanation: "यह ऐप आपातकालीन ट्राइएज के लिए प्रसव खतरों की जांच करता है। रिकॉर्ड करने के लिए माइक दबाएं या 'एक उदाहरण आज़माएं' पर क्लिक करें।",
    trySampleBtn: "एक उदाहरण आज़माएं ✨",
    voiceTypingUnavailable: "आवाज़ टाइपिंग अनुपलब्ध है - कृपया नीचे कीबोर्ड का उपयोग करें",
    patientSymptomLabel: "मरीज की बीमारी के लक्षणों को यहाँ लिखें या समीक्षा करें:",
    textareaPlaceholder: "मरीज के लक्षणों को यहाँ विस्तार से टाइप भी कर सकते हैं या सुधार कर सकते हैं...",
    reviewAndEdit: "आगे बढ़ने से पहले कृपया ऊपर समीक्षा करें और बदलाव करें",
    orTapGraphics: "अथवा नीचे दिए संकेत चित्र सीधे चुनें",
    tapToIncludeAlerts: "संकेत स्पर्श करके दर्ज करें:",
    presetWarningTTS: "नीचे दिए गए आपातकालीन खतरे के संकेतों को सीधे स्पर्श करके दर्ज करें: रक्तस्राव, सूजन, तीव्र सिरदर्द, शिशु की हलचल में कमी, या प्रसव पूर्व पानी छूटना।",
    supportivePhotoAttachment: "मरीज की स्वास्थ्य फोटो जोडें (वैकल्पिक):",
    photoCaptureTTS: "लक्षण की फोटो खींचें और जांच प्रणाली में जोडें, जैसे सूजन, त्वचा पर दाने या फीकी त्वचा।"
  },
  sw: {
    disclaimer: "Msaada wa maamuzi ya uzazi pekee. Daima tafuta ushauri wa daktari wa dharura haraka.",
    tapToSpeak: "BONYEZA NA USEME DALILI",
    recordingActive: "TUNASIKILIZA... ONGEA SASA",
    snapPhoto: "PIGA PICHA YA ALAMA",
    photoAttached: "PICHA IMESHAPAKIWA",
    removePhoto: "Ondoa Picha",
    analyzeBtn: "KAGUA AFYA SASA HIVI",
    analyzingText: "Tunatafuta alama za hatari...",
    startNewBtn: "KAGUA MGONJWA MWINGINE",
    backBtn: "Rudi Nyuma",
    errorTitle: "Tathmini imeshindikana. Tafadhali ongea wazi au andika dalili zaidi.",
    speakAgain: "Sikiliza Maelezo Tena",
    welcomeGuide: "Karibu. Bonyeza duara la sauti kueleza dalili, ou piga picha ya sehemu iliyoathirika.",
    urgentAlert: "MSUKUME HOSPITALINI HARAKA SANA!",
    monitorAlert: "NENDA CLINIC KWA UKAGUZI ZAIDI!",
    routineAlert: "MIMBA IKO SALAMA NA YA KAWAIDA",
    symptomBleeding: "Kutoka Damu au madoadoa",
    symptomSwelling: "Kuvimba miguu au uso",
    symptomHeadache: "Kuumwa Kichwa na Maono hafifu",
    symptomBaby: "Mtoto hachezi kabisa",
    symptomWater: "Maji ya uzazi kuvuja kabla ya wakati",
    appExplanation: "Programu hii inachunguza hatari za ujauzito ili kusaidia dharura. Gonga maikrofoni ili kurekodi au bofya 'Jaribu Mfano' juu ya sanduku.",
    trySampleBtn: "Jaribu Mfano ✨",
    voiceTypingUnavailable: "Kuandika kwa sauti hakupatikani - tafadhali tumia kibodi hapa chini",
    patientSymptomLabel: "Maelezo ya dalili za kliniki za mgonjwa:",
    textareaPlaceholder: "Andika, hariri, au ongeza alama za hatari hapa moja kwa moja. Angalia maandishi kwa makini...",
    reviewAndEdit: "Tafadhali kagua na ufanye mabadiliko hapo juu kabla ya kuendelea",
    orTapGraphics: "AU BONYEZA HARAKA ALAMA YA HATARI",
    tapToIncludeAlerts: "BONYEZA ILI KUINGIZA ALAMA HIZI ZA HATARI:",
    presetWarningTTS: "Gonga ili ujumuishe tahadhari hizi za kawaida za hatari kwa wajawazito: kuvuja damu, miguu kuvimba, maumivu makali ya kichwa, mtoto kutocheza, na chupa kupasuka.",
    supportivePhotoAttachment: "PICHA YA KUSAIDIA PICHA YA KLINIKI:",
    photoCaptureTTS: "Pata msaada wa kliniki kwa hiari kwa kuunganisha picha inayoonyesha dalili za hatari kama vile kuvimba au ngozi kufifia."
  },
  es: {
    disclaimer: "Soporte de decisiones de embarazo. Acuda al hospital de inmediato en caso de emergencia.",
    tapToSpeak: "TOQUE Y DESCRIBA LOS SÍNTOMAS",
    recordingActive: "ESCUCHANDO COMPROMETIDAMENTE... HABLE",
    snapPhoto: "TOMAR FOTO DE SEÑAL",
    photoAttached: "FOTO CARGADA CORRECTAMENTE",
    removePhoto: "Eliminar Foto",
    analyzeBtn: "EVALUAR SALUD DE INMEDIATO",
    analyzingText: "Analizando señales de peligro...",
    startNewBtn: "EVALUAR SIGUIENTE GESTANTE",
    backBtn: "Atrás",
    errorTitle: "No se pudo realizar la evaluación. Hable más claro o añada más detalles.",
    speakAgain: "Escuchar indicaciones de voz nuevamente",
    welcomeGuide: "Bienvenida. Toque el micrófono para describir los síntomas o cargue una foto de los signos de peligro.",
    urgentAlert: "¡TRASLADO URGENTEMENTE AL HOSPITAL AHORA!",
    monitorAlert: "¡CONSULTAR CON DOCTOR LO ANTES POSIBLE!",
    routineAlert: "EMBARAZO SALUDABLE Y COMPLETAMENTE NORMAL",
    symptomBleeding: "Sangrado o manchas de sangre",
    symptomSwelling: "Pies, manos o rostro hinchados",
    symptomHeadache: "Dolor de cabeza intenso o vista nublada",
    symptomBaby: "El bebé no presenta movimientos",
    symptomWater: "Fuga o pérdida de líquido amniótico",
    appExplanation: "Esta aplicación evalúa los signos de peligro en el embarazo para el triage. Toque el micrófono para grabar o haga clic en 'Probar un Ejemplo'.",
    trySampleBtn: "Probar un Ejemplo ✨",
    voiceTypingUnavailable: "Escritura de voz no disponible - use el teclado a continuación",
    patientSymptomLabel: "Descripción de los síntomas clínicos de la paciente:",
    textareaPlaceholder: "Escriba, edite o añada los síntomas de la paciente directamente. Revise el texto cuidadosamente...",
    reviewAndEdit: "Por favor, revise y edite el texto antes de continuar",
    orTapGraphics: "O SELECCIONE RÁPIDAMENTE LOS GRÁFICOS",
    tapToIncludeAlerts: "TOQUE PARA INCLUIR ESTAS ALERTAS ESTÁNDAR:",
    presetWarningTTS: "Toque para incluir estas alertas de peligro materno estándar: sangrado vaginal, hinchazón, dolor de cabeza severo, falta de movimiento del bebé o pérdida de líquido.",
    supportivePhotoAttachment: "FOTO CLÍNICA DE APOYO (OPCIONAL):",
    photoCaptureTTS: "Adjunte una foto ilustrativa de los síntomas de peligro tales como hinchazón, erupción o piel de tono pálido."
  },
  fr: {
    disclaimer: "Outil de tri de maternité. Consultez immédiatement les urgences gynécologiques en cas de problème.",
    tapToSpeak: "TOUCHEZ ET DÉCRIVEZ LES SYMPTÔMES",
    recordingActive: "ÉCOUTE ACTIVE... PARLEZ MAINTENANT",
    snapPhoto: "PRENDRE UNE PHOTO DES SIGNES",
    photoAttached: "PHOTO CHARGÉE AVEC SUCCÈS",
    removePhoto: "Retirer la Photo",
    analyzeBtn: "ÉVALUER LA SANTÉ MAINTENANT",
    analyzingText: "Examen des indicateurs obstétricaux...",
    startNewBtn: "EXAMINER LA PATIENTE SUIVANTE",
    backBtn: "Retour",
    errorTitle: "Échec de l'évaluation. Parlez clairement ou donnez plus de détails.",
    speakAgain: "Réécouter les conseils vocaux",
    welcomeGuide: "Bienvenue. Touchez le bouton micro pour décrire les symptômes, ou prenez une photo des signes cliniques.",
    urgentAlert: "RÉFÉRER D'URGENCE À L'HÔPITAL IMMÉDIATEMENT !",
    monitorAlert: "VISITE CLINIQUE RECOMMANDÉE RAPIDEMENT !",
    routineAlert: "GROSSESSE STABLE ET DÉVELOPPEMENT NORMAL",
    symptomBleeding: "Saignements ou pertes rouges",
    symptomSwelling: "Gonflement des membres ou du visage",
    symptomHeadache: "Céphalée aiguë ou vision floue",
    symptomBaby: "Absence de mouvements fœtaux",
    symptomWater: "Perte de liquide ou fissure de la poche",
    appExplanation: "Cette application évalue les risques de grossesse pour le tri. Appuyez sur le micro pour enregistrer ou cliquez sur 'Tester un Exemple'.",
    trySampleBtn: "Tester un Exemple ✨",
    voiceTypingUnavailable: "Saisie vocale indisponible - veuillez utiliser le clavier ci-dessous",
    patientSymptomLabel: "Description textuelle des symptômes cliniques :",
    textareaPlaceholder: "Saisissez, modifiez ou complétez ici directement les signes de danger. Relisez attentivement...",
    reviewAndEdit: "Veuillez vérifier et modifier le texte ci-dessus avant de continuer",
    orTapGraphics: "OU APPUYEZ SUR LES GRAPHIQUES DE SIGNAUX",
    tapToIncludeAlerts: "TOUCHEZ POUR AJOUTER CES ALERTES MATERNELLES :",
    presetWarningTTS: "Touchez pour inclure ces alertes de danger maternel standard : Saignements, Gonflement, Céphalée aiguë, Absence de mouvements fœtaux, et Fissure de la poche.",
    supportivePhotoAttachment: "PHOTO CLINIQUE DE SOUTIEN :",
    photoCaptureTTS: "Ajoutez un soutien clinique en joignant une photo illustrative des symptômes de danger comme le gonflement, l'éruption cutanée ou la pâleur."
  },
  pt: {
    disclaimer: "Suporte de triagem e apoio materno. Em caso de alerta, procure ajuda hospitalar imediatamente.",
    tapToSpeak: "TOQUE E DIGA OS SINTOMAS DO PACIENTE",
    recordingActive: "OUVINDO ATENTAMENTE... FALE AGORA",
    snapPhoto: "TIRAR FOTO DOS SINTOMAS VISIVEIS",
    photoAttached: "FOTO CARREGADA DE FORMA BEM SUCEDIDA",
    removePhoto: "Limpar Foto",
    analyzeBtn: "VERIFICAR SINAIS CLÍNICOS AGORA",
    analyzingText: "Analisando gravidade dos sintomas...",
    startNewBtn: "ATENDER PRÓXIMA PACIENTE",
    backBtn: "Voltar",
    errorTitle: "Não foi possível realizar o checkup. Fale mais alto ou dê mais dados.",
    speakAgain: "Ouvir recomendações por voz novamente",
    welcomeGuide: "Prezada profissional, toque no microfone para descrever possíveis problemas de parto ou anexe uma foto de apoio.",
    urgentAlert: "ENCAMINHAR DE EMERGÊNCIA AO HOSPITAL JÁ!",
    monitorAlert: "CONSULTAR COM MÉDICO PARA EXAME DETALHADO!",
    routineAlert: "GESTANTE SEGURA E EXAMES EM DIA",
    symptomBleeding: "Sangramento vaginal anormal",
    symptomSwelling: "Pés, tornozelos ou rosto muito inchados",
    symptomHeadache: "Forte dor de cabeça ou visão embaçada",
    symptomBaby: "Redução ou falta de movimentos do bebê",
    symptomWater: "Bolsa rompida ou líquido escorrendo",
    appExplanation: "Este aplicativo avalia os riscos da gravidez para triagem. Toque no microfone para gravar ou clique em 'Testar um Exemplo'.",
    trySampleBtn: "Testar um Exemplo ✨",
    voiceTypingUnavailable: "Digitação por voz indisponível - use o teclado abaixo",
    patientSymptomLabel: "Descrição textual dos sintomas da paciente:",
    textareaPlaceholder: "Escreva, edite ou altere as queixas da gestante aqui diretamente. Revise o texto com atenção...",
    reviewAndEdit: "Por favor, revise e edite o texto acima antes de avançar",
    orTapGraphics: "OU SELECIONE RAPIDAMENTE OS GRÁFICOS DE ALERTA",
    tapToIncludeAlerts: "TOQUE PARA INCLUIR OS ALERTAS MATERNOS PADRÃO:",
    presetWarningTTS: "Toque para incluir estes alertas de gravidade materna padrão: Sangramento, Inchaço extremo, Dor de cabeça severa, Bebê sem mexer e Bolsa rompida.",
    supportivePhotoAttachment: "ANEXO DE FOTO CLÍNICA DE APOIO:",
    photoCaptureTTS: "Obtenha suporte clínico anexando uma foto ilustrativa dos sintomas observados, como inchaço intenso ou manchas na pele."
  },
  bn: {
    disclaimer: "ভার্চুয়াল ধাত্রী নির্দেশিকা। কোনো জরুরি লক্ষণে অবিলম্বে প্রসূতি হাসপাতালে যান।",
    tapToSpeak: "মাইক চেপে রোগীর শারীরিক সমস্যা বলুন",
    recordingActive: "মনোযোগ দিয়ে শুনছি... এখন স্পষ্ট মুখে বলুন",
    snapPhoto: "ঝুঁকিপূর্ণ লক্ষণের ছবি তুলুন",
    photoAttached: "ছবি সফলভাবে যুক্ত করা হয়েছে",
    removePhoto: "ছবি মুছে ফেলুন",
    analyzeBtn: "স্বাস্থ্যের অবস্থা এখনই দেখুন",
    analyzingText: "গর্ভবতী মায়ের লক্ষণ বিবেচনা করা হচ্ছে...",
    startNewBtn: "পরবর্তী রোগীর পরীক্ষা করুণ",
    backBtn: "পেছনে যান",
    errorTitle: "মূল্যায়ন সম্পূর্ণ করা যায়নি। অনুগ্রহ করে বিস্তারিত বা স্পষ্ট করে বলুন।",
    speakAgain: "কণ্ঠস্বরের উপদেশ পুনরায় শুনুন",
    welcomeGuide: "স্বাগতম। মাইক চেপে রোগীর সমস্যা বর্ণনা করুন, অথবা বিপদ চিহ্নের ছবি ক্যামেরা দিয়ে যোগ করুন।",
    urgentAlert: "জরুরী ভিত্তিতে তাড়াতাড়ি হাসপাতালে স্থানান্তর করুন!",
    monitorAlert: "নিকটস্থ ক্লিনিকে বিশেষ স্বাস্থ্য পরীক্ষা করান!",
    routineAlert: "গর্ভাবস্থা সম্পূর্ণ ভালো এবং গর্ভের অবস্থা স্বাভাবিক",
    symptomBleeding: "রক্তপাত বা রক্ত দেখা যাওয়া",
    symptomSwelling: "পা, হাত বা চোখ অতিরিক্ত ফুলে যাওয়া",
    symptomHeadache: "তীব্র মাথাব্যथा বা চোখে অস্পষ্ট দেখা",
    symptomBaby: "বাচ্চার স্বাভাবিক নড়াচড়া বন্ধ হওয়া",
    symptomWater: "প্রসবের আগেই যোনি বেয়ে পানি ভাঙা",
    appExplanation: "এই অ্যাপটি গর্ভাবস্থার বিপদের লক্ষণ মূল্যায়ন করে সাহায্য করে। রোগের কথা রেকর্ড করতে মাইক টিপুন বা 'একটি উদাহরণ দেখুন' অপশনে ক্লিক করুন।",
    trySampleBtn: "একটি উদাহরণ দেখুন ✨",
    voiceTypingUnavailable: "কণ্ঠস্বর টাইপিং উপলব্ধ নয় - নিচে কিবোর্ড ব্যবহার করুন",
    patientSymptomLabel: "রোগীর ক্লিনিকাল লক্ষণের বিবরণী:",
    textareaPlaceholder: "রোগীর বিপদের লক্ষণগুলো এখানে সরাসরি টাইপ বা এডিট করুন। সতর্কতার সাথে লেখাটি পরীক্ষা করুন...",
    reviewAndEdit: "অনুগ্রহ করে সামনে যাওয়ার আগে উপরে লেখাটি পরীক্ষা ও সংশোধন করুন",
    orTapGraphics: "অথবা দ্রুত ছবির সাহায্যে লক্ষণ চিহ্নিত করুন",
    tapToIncludeAlerts: "আদর্শ মাতৃত্বকালীন বিপদ সংকেত যোগ করতে চাপুন:",
    presetWarningTTS: "আদর্শ মাতৃত্বকালীন বিপদ সংকেতগুলো সরাসরি বেছে নিতে স্পর্শ করুন: রক্তপাত, অতিরিক্ত ফোলাভাব, তীব্র মাথাব্যথা, বাচ্চার নড়াচড়াহীনতা বা পানি ভাঙা।",
    supportivePhotoAttachment: "সমর্থিত ক্লিনিকাল ছবির সংযুক্তি:",
    photoCaptureTTS: "প্রয়োজনে বিপদের লক্ষণগুলির সচিত্র ছবি তুলুন যেমন ফোলা অংশ বা বিবর্ণ ত্বক এবং আপলোড করুন।"
  },
  ar: {
    disclaimer: "أداة تدريب لفرز حالات الحمل. يرجى مراجعة الطبيب المختص أو المستشفى فوراً.",
    tapToSpeak: "اضغطي وتحدثي لوصف الأعراض",
    recordingActive: "نستمع إليكِ بدقة... تحدثي الآن",
    snapPhoto: "التقاط صورة للعلامة",
    photoAttached: "تم تحميل الصورة بنجاح",
    removePhoto: "حذف الصورة",
    analyzeBtn: "تحقق من الحالة الصحية الآن",
    analyzingText: "تحليل علامات الحمل الخطرة...",
    startNewBtn: "فحص المريضة التالية",
    backBtn: "العودة للخلف",
    errorTitle: "فشل التقييم. يرجى التحدث بوضوح أو تقديم مزيد من التفاصيل.",
    speakAgain: "سماع التوجيه الصوتي مرة أخرى",
    welcomeGuide: "مرحباً بكِ. اضغطي على الميكروفون لوصف الأعراض أو تصفحي صورة للعلامات الخطرة.",
    urgentAlert: "الرجاء الإحالة الفورية إلى المستشفى الآن!",
    monitorAlert: "زيارة العيادة للفحص الدقيق والتحقق للأهمية!",
    routineAlert: "الحمل مستقر والحالة طبيعية تماماً",
    symptomBleeding: "نزيف أو بقع دماء",
    symptomSwelling: "تورم القدمين، الساقين أو الوجه",
    symptomHeadache: "صداع شديد أو زغللة في العين",
    symptomBaby: "الجنين لا يتحرك",
    symptomWater: "نزول مياه أو تسريب ماء الرحم",
    appExplanation: "يقوم هذا التطبيق بفحص علامات الخطر في الحمل للفرز السريع. اضغط على الميكروفون للتسجيل أو انقر فوق 'تجربة مثال' فوق مربع النص.",
    trySampleBtn: "تجربة مثال ✨",
    voiceTypingUnavailable: "الكتابة بالصوت غير متاحة - يرجى استخدام لوحة المفاتيح أدناه",
    patientSymptomLabel: "الوصف النصي للأعراض الطبية للمريضة:",
    textareaPlaceholder: "اكتب أو عدل أو أضف بوادر الخطر هنا مباشرة. راجع النص المكتوب بعناية...",
    reviewAndEdit: "يرجى مراجعة وتعديل النص أعلاه قبل الاستمرار",
    orTapGraphics: "أو اضغط بسرعة على الرموز التعبيرية",
    tapToIncludeAlerts: "اضغط لإدراج تنبيهات الأمومة القياسية هذه:",
    presetWarningTTS: "انقر لتضمين تنبيهات الخطر القياسية للأمهات: نزيف أو بقع دماء، تورم الوجه والقدمين، صداع شديد، جنين لا يتحرك، وتسرب ماء الرحم.",
    supportivePhotoAttachment: "مرفق الصورة الطبية المساعدة للحالة:",
    photoCaptureTTS: "عزز تقييمك بإرفاق صورة توضيحية للأعراض الظاهرة، مثل التورم أو الطفح الجلدي أو شحوب الجلد."
  },
  te: {
    disclaimer: "గర్భధారణ ప్రాథమిక నిర్ధారణ సాధనం. అత్యవసర పరిస్థితుల్లో వెంటనే నిపుణులైన వైద్యుడిని సంప్రదించండి.",
    tapToSpeak: "నొక్కి రోగి యొక్క అనారోగ్య సమస్యలను చెప్పండి",
    recordingActive: "స్పష్టంగా వింటున్నాము... సమయం ప్రారంభమైంది",
    snapPhoto: "బాధిత ప్రాంతం లేదా వాపుల ఫోటో తీయండి",
    photoAttached: "రోగి లక్షణాల క్లినికల్ ఫోటో జతచేయబడింది",
    removePhoto: "ఫోటోను తొలగించండి",
    analyzeBtn: "ఆరోగ్య ప్రమాద స్థాయిని ఇప్పుడే లెక్కించండి",
    analyzingText: "గర్భిణీ ప్రమాద హెచ్చరికలను విశ్లేషిస్తున్నాము...",
    startNewBtn: "తదుపరి రోగి ఆరోగ్య పరీక్ష",
    backBtn: "వెనక్కి పోండి",
    errorTitle: "విశ్లేషణ సాధ్యం కాలేదు. గొంతును స్పష్టంగా చేసి మరోసారి ప్రయత్నించండి.",
    speakAgain: "ఆరోగ్య సలహాను మళ్ళీ ప్レー చేయండి",
    welcomeGuide: "స్వాగతం. మైక్ ఉన్న గుండ్రటి గుర్తును తాకి రోగి బాధలను స్పష్టంగా చెప్పండి లేదా వాపు ఫోటో జతచేయండి.",
    urgentAlert: "క్షణం ఆలస్యం చేయకుండా తక్షణమే ఆసుపత్రికి చేర్చండి!",
    monitorAlert: "క్లినిక్‌కి వెళ్ళి వివరణాత్మక తనిఖీ చేయించుకోవాలి!",
    routineAlert: "గర్భధారణ సురక్షితంగా మరియు ఆరోగ్యవంతంగా ఉంది",
    symptomBleeding: "రక్తస్రావం కావడం లేదా ఎర్రటి స్రావాలు",
    symptomSwelling: "కాళ్ళు, చేతులు లేదా ముఖం వాపు రావడం",
    symptomHeadache: "నయం కాని తీవ్రమైన తలనొప్పి కంటి సమస్యలు",
    symptomBaby: "కడుపులోని బిడ్డ కదలకుండా స్థిమితంగా ఉండడం",
    symptomWater: "నొప్పి రాకముందే నీరు విడిపోవడం",
    appExplanation: "ఈ యాప్ గర్భధారణలోని ప్రమాద గుర్తులను విశ్లేషిస్తుంది. రికార్డ్ చేయడానికి మైక్ నొక్కండి లేదా 'ఉదాహరణ ప్రయత్నించండి' పై క్లిక్ చేయండి.",
    trySampleBtn: "ఉదాహరణ ప్రయత్నించండి ✨",
    voiceTypingUnavailable: "వాయిస్ టైపింగ్ అందుబాటులో లేదు - దయచేసి కింది కీబోర్డ్ ఉపయోగించండి",
    patientSymptomLabel: "రోగి యొక్క వైద్య సంకేతాల వివరణ:",
    textareaPlaceholder: "రోగి లక్షణాలను ఇక్కడ నేరుగా నమోదు చేయండి లేదా సవరించండి. వచనాన్ని జాగ్రత్తగా సమీక్షించండి...",
    reviewAndEdit: "ముందుకు వెళ్లే ముందు దయచేసి పైన ఉన్న వచనాన్ని సమీక్షించి, అవసరమైతే సవరించండి",
    orTapGraphics: "లేదా కింద సూచించిన చిత్రాలను తాకండి",
    tapToIncludeAlerts: "సాధారణ గర్భధారణ హెచ్చరికలను చేర్చడానికి నొక్కండి:",
    presetWarningTTS: "సాధారణ గర్భధారణ హెచ్చరికలను నేరుగా చేర్చడానికి నొక్కండి: రక్తస్రావం, తీవ్రమైన వాపు, తలనొప్పి, బిడ్డ కదలికలు లేకపోవడం, లేదా నీరు విడిపోవడం.",
    supportivePhotoAttachment: "రోగి ఆరోగ్య సహాయక ఫోటో జతచేయండి:",
    photoCaptureTTS: "వాపు, చర్మం రంగు మారడం వంటి ప్రమాద సంకేతాలను స్పష్టంగా చూపించే ఫోటోను జతచేయండి."
  },
  vi: {
    disclaimer: "Trợ lý hỗ trợ thai kỳ dã ngoại. Luôn tìm đến bác sỹ chuyên khoa ngay khi phát hiện bất thường.",
    tapToSpeak: "BẤM VÀ MÔ TẢ CÁC TRIỆU CHỨNG LÂM SÀNG",
    recordingActive: "ĐANG LẮNG NGHE CHĂM CHÚ... HÃY NÓI",
    snapPhoto: "CHỤP ẢNH TRIỆU CHỨNG THỰC TẾ",
    photoAttached: "ẢNH TẢI LÊN TIÊN TIẾN THÀNH CÔNG",
    removePhoto: "Gỡ bỏ ảnh",
    analyzeBtn: "KIỂM TRA AN TOÀN SẢN PHỤ NGAY",
    analyzingText: "Hệ thống đang rà soát tín hiệu báo động...",
    startNewBtn: "ĐỒNG HÀNH KHÁM BỆNH NHÂN TIẾP THEO",
    backBtn: "Trở lại",
    errorTitle: "Nhận dạng thất bại. Hãy điều chỉnh âm lượng hoặc cung cấp mô tả chi tiết hơn.",
    speakAgain: "Nghe lại chỉ dẫn âm thanh từ bác sỹ ảo",
    welcomeGuide: "Xin chào cán bộ y tế. Hãy nhấn vào micro để đọc bệnh, hoặc bấm chụp ảnh vùng phù nề chân tay.",
    urgentAlert: "CẦN CHUYỂN VIỆN KHẨN CẤP ĐẾN BỆNH VIỆN NGAY LẬP TỨC!",
    monitorAlert: "CẦN THĂM KHÁM CLINIC ĐỂ THEO DÕI SÁT SAO!",
    routineAlert: "THAI KỲ KHỎE MẠNH VÀ HOÀN TOÀN BÌNH THƯỜNG",
    symptomBleeding: "Chảy máu âm đạo bất thường",
    symptomSwelling: "Sưng tay chân hoặc mặt rõ rệt",
    symptomHeadache: "Đau đầu như búa bổ hoặc mờ mắt",
    symptomBaby: "Thai nhi giảm cử động hay nằm im",
    symptomWater: "Chảy nước ối sớm hay vỡ ối trước cơn đau",
    appExplanation: "Ứng dụng này rà soát nguy cơ thai sản để phân loại cấp cứu. Hãy nhấn micro để nói hoặc chọn 'Thử mẫu điển hình' phía trên ô nhập.",
    trySampleBtn: "Thử mẫu điển hình ✨",
    voiceTypingUnavailable: "Chức năng nhập bằng giọng nói tạm thời lỗi - vui lòng gõ phím bên dưới",
    patientSymptomLabel: "Chi tiết mô tả triệu chứng lâm sàng của sản phụ:",
    textareaPlaceholder: "Nhập, sửa đổi hoặc thêm các dấu hiệu nguy hiểm trực tiếp tại đây. Hãy rà soát kỹ văn bản...",
    reviewAndEdit: "Vui lòng xem lại và thực hiện các chỉnh sửa phía trên trước khi tiếp tục",
    orTapGraphics: "HOẶC GÕ NHANH CÁC BIỂU TƯỢNG TRIỆU CHỨNG",
    tapToIncludeAlerts: "GÕ ĐỂ CHỌN NHANH CÁC CẢNH BÁO THAI SẢN CHUẨN:",
    presetWarningTTS: "Gõ để chọn nhanh các cảnh báo thai sản khẩn cấp chuẩn: chảy máu bất thường, sưng tay chân mặt, đau đầu dữ dội, thai giảm cử động hay rỉ ối sớm.",
    supportivePhotoAttachment: "HÌNH ẢNH LÂM SÀNG HỖ TRỢ ĐÍNH KÈM:",
    photoCaptureTTS: "Hỗ trợ chẩn đoán bằng cách đính kèm ảnh chụp thực tế triệu chứng như phù nề, phát ban hay nhợt nhạt ở da."
  },
  tr: {
    disclaimer: "Ebelik ve doğum karar yardım aracı. Acil durumlarda vakit kaybetmeden hastaneye gidin.",
    tapToSpeak: "DOKUNUN VE HASTA SIKAYETINI ANLATIN",
    recordingActive: "DİKKATLE DİNLİYORUZ... ŞİMDİ KONUŞUN",
    snapPhoto: "TEHLİKE BELİRTİSİ FOTOĞRAFI EKLE",
    photoAttached: "KLİNİK BELİRTİ GÖRSELİ YÜKLENDİ",
    removePhoto: "Fotoğrafı Kaldır",
    analyzeBtn: "SAĞLIK RİSKİNİ ŞİMDİ SORGULA",
    analyzingText: "Tehlikeli bulgular kontrol ediliyor...",
    startNewBtn: "DİĞER HASTAYA GEÇİŞ YAP",
    backBtn: "Geri",
    errorTitle: "Karar desteği alınamadı. Lütfen daha detaylı ve tane tane anlatın.",
    speakAgain: "Sesli Yönlendirmeyi Yeniden Dinle",
    welcomeGuide: "Hoş geldiniz. Ses kaydetmek için mikrofona dokunun ya da şikayeti gösteren bir fotoğraf çekin.",
    urgentAlert: "DERHAL EN YAKIN HASTANEYE SEVK EDİN!",
    monitorAlert: "TAKİP VE DETAYLI MUAYENE İÇİN KLİNİĞE GİDİLMELİ!",
    routineAlert: "GEBELİK SAĞLIKLI VE GELİŞİM TAMAMIYLA NORMAL",
    symptomBleeding: "Vajinal kanama veya kırmızı lekelenme",
    symptomSwelling: "Aşırı ayak, bacak ya da yüz şişmesi",
    symptomHeadache: "Şiddetli baş ağrısı ve görme bozukluğu",
    symptomBaby: "Bebek hareket hissinin kesilmesi",
    symptomWater: "Sancı başlamadan suyun gelmesi",
    appExplanation: "Bu uygulama triyaj için hamilelik tehlikelerini tarar. Kaydetmek için mikrofona basıp konuşun veya 'Örnek Dene'ye tıklayın.",
    trySampleBtn: "Örnek Dene ✨",
    voiceTypingUnavailable: "Sesle yazar devre dışı - lütfen aşağıdaki klavyeyi uygulayın",
    patientSymptomLabel: "Hasta Klinik Belirtileri Metin Açıklaması:",
    textareaPlaceholder: "Tehlike işaretlerini doğrudan buraya yazın, düzenleyin veya ekleyin. Metni dikkatlice gözden geçirin...",
    reviewAndEdit: "Lütfen devam etmeden önce yukarıdaki girdileri inceleyin ve düzenleyin",
    orTapGraphics: "VEYA DOĞRUDAN GRAFİKSEL BULGULARA DOKUNUN",
    tapToIncludeAlerts: "STANDART GEBELİK ALERTLERİNİ EKLEMEK İÇİN SORGULA:",
    presetWarningTTS: "Standart gebelik tehlike uyarılarını eklemek için dokunun: Vajinal Kanama, Şişlik, Şiddetli Baş Ağrısı, Bebeğin Oynamaması ya da Suyun Gelmesi.",
    supportivePhotoAttachment: "KLİNİK DESTEKÇİ GÖRSEL EKLEME:",
    photoCaptureTTS: "Şişlik, döküntü veya soluk ten gibi gözle görülür tehlike işaretlerinin bir fotoğrafını çekip klinik destelemeye yardımcı olun."
  },
  ur: {
    disclaimer: "زچگی صحت کے خطرے کا ٹول۔ ہنگامی صورتحال میں فوراً ڈاکٹر یا ہسپتال سے رجوع کریں۔",
    tapToSpeak: "دبائیں اور مریض کے علامات بتائیں",
    recordingActive: "ہم سن رہے ہیں... اب بولیں",
    snapPhoto: "علامت کی تصویر بنائیں",
    photoAttached: "طبی تصویر کامیابی سے منسلک ہوگئی",
    removePhoto: "تصویر ہٹائیں",
    analyzeBtn: "صحت کے خطرے کی ابھی جانچ کریں",
    analyzingText: "خطرے کی علامات کا جائزہ لیا جا رہا ہے...",
    startNewBtn: "اگلے مریض کی جانچ کریں",
    backBtn: "پیچھے جائیں",
    errorTitle: "جائزہ ناکام رہا۔ براہ کرم واضح اور تفصیل سے بتائیں۔",
    speakAgain: "طبی مشورہ دوبارہ سنیں",
    welcomeGuide: "خوش آمدید۔ مائیک کو دبا کر مریض کی علامات بتائیں یا خطرے کی علامت کی تصویر منسلک کریں۔",
    urgentAlert: "بغیر کسی تاخیر کے فوراً ہسپتال منتقل کریں!",
    monitorAlert: "قریبی کلینک جا کر تفصیلی چیک اب کروائیں!",
    routineAlert: "حمل بالکل محفوظ اور نارمل ہے",
    symptomBleeding: "خون بہنا یا سرخ دھبے آنا",
    symptomSwelling: "پاؤں، ہاتھوں یا چہرے پر سوجن",
    symptomHeadache: "شدید درد سر یا دھندلا نظر آنا",
    symptomBaby: "بچے کی حرکت بند ہوجانا",
    symptomWater: "درد شروع ہونے سے پہلے پانی بہنا",
    appExplanation: "یہ ایپ ہنگامی حالت کے لئے حمل کے خطرناک علامات کی جانچ کرتی ہے۔ ریکارڈ کرنے کے لئے مائیک دبائیں یا 'مثال آزمائیں' پر کلک کریں۔",
    trySampleBtn: "مثال آزمائیں ✨",
    voiceTypingUnavailable: "آواز کے ذریعے لکھنے کی سہولت غیر فعال ہے - براہ کرم کی بورڈ استعمال کریں",
    patientSymptomLabel: "مریضہ کی طبی علامات کی تفصیل:",
    textareaPlaceholder: "مریضہ کے خطرے کی علامات یہاں براہ راست درج یا ترمیم کریں۔ لکھے گئے متن کو غور سے پڑھیں...",
    reviewAndEdit: "براہ کرم آگے بڑھنے سے پہلے اوپر والے متن پر نظرثانی اور ترمیم کریں",
    orTapGraphics: "یا نیچے بنے ہوئے علامتی نشان دبا کر منتخب کریں",
    tapToIncludeAlerts: "جنیاتی خطرے کی علامات شامل کرنے کے لئے دبائیں:",
    presetWarningTTS: "نیچے دی گئی نشانیوں کو دبا کر شامل کریں: خون آنا، شدید سوجن، تیز سردرد، بچے کی حرکت کا بند ہونا، یا پانی بہنا۔",
    supportivePhotoAttachment: "مریضہ کی طبی تصویر منسلک کریں:",
    photoCaptureTTS: "امکاناتی معائنے کے لئے مریضہ کی سوجن یا رنگت کی واضح تصویر کھینچ کر شامل کریں۔"
  },
  mr: {
    disclaimer: "गरोदरपण जोखीम मूल्यांकन साधन. आणीबाणीच्या परिस्थितीत त्वरित डॉक्टरांचा सल्ला घ्या.",
    tapToSpeak: "बटण दाबा आणि लक्षणे सांगा",
    recordingActive: "आम्ही ऐकत आहोत... आता बोला",
    snapPhoto: "लक्षणे दर्शवणारा फोटो काढा",
    photoAttached: "वैदयकीय फोटो जोडला गेला आहे",
    removePhoto: "फोटो काढून टाका",
    analyzeBtn: "आरोग्य धोक्याची त्वरित तपासणी करा",
    analyzingText: "धोक्याच्या लक्षणांचे विश्लेषण सुरू आहे...",
    startNewBtn: "पुढील रुग्णाची तपासणी करा",
    backBtn: "मागे जा",
    errorTitle: "तपासणी अयशस्वी झाली. कृपया अधिक स्पष्टपणे किंवा सविस्तर सांगा.",
    speakAgain: "ऑडिओ मार्गदर्शक पुन्हा खेळा",
    welcomeGuide: "स्वागत आहे. गरोदर मातेची लक्षणे स्पष्ट सांगण्यासाठी माईक दाबा किंवा सूज आलेला फोटो जोडा.",
    urgentAlert: "त्वरित आणि विनाविलंब रुग्णालयात दाखल करा!",
    monitorAlert: "नजीकच्या केंद्रात जाऊन सविस्तर तपासणी करा!",
    routineAlert: "गरोदरपण सुरक्षित आणि सामान्य आहे",
    symptomBleeding: "रक्तस्राव किंवा लाल रंगाचा स्राव",
    symptomSwelling: "पाय, हात किंवा चेहऱ्यावर सूज",
    symptomHeadache: "तीव्र डोकेदुखी किंवा अंधुक दिसणे",
    symptomBaby: "बाळाची हालचाल बंद होणे",
    symptomWater: "वेळपूर्वी योनीतून पाणी सुटणे",
    appExplanation: "हे ॲप गरोदरपणातील धोक्याच्या लक्षणांची तपासणी करते. रेकॉर्ड करण्यासाठी माईक दाबा किंवा 'उदाहरण पहा' वर क्लिक करा.",
    trySampleBtn: "उदाहरण पहा ✨",
    voiceTypingUnavailable: "आवाजी टायपिंग अनुपलब्ध आहे - कृपया खालील कीबोर्ड वापरा",
    patientSymptomLabel: "रुग्णाच्या आजाराच्या लक्षणांचे कायदेशीर वर्णन:",
    textareaPlaceholder: "रुग्णाचे धोक्याची लक्षणे येथे थेट लिहा किंवा बदल करा. मजकुराचे काळजीपूर्वक पुनरावलोकन करा...",
    reviewAndEdit: "पुढे जाण्यापूर्वी कृपया वरील मजकुराचे पुनरावलोकन आणि दुरुस्ती करा",
    orTapGraphics: "किंवा इतर चिन्हांवर स्पर्श करून थेट जोडा",
    tapToIncludeAlerts: "खालीलपैकी योग्य असणारे धोक्याचे सामान्य संकेत निवडा:",
    presetWarningTTS: "धोक्याचे सामान्य संकेत थेट समाविष्ट करण्यासाठी स्पर्श करा: रक्तस्राव, सूज, तीव्र डोकेदुखी, बाळाची हालचाल नसणे, किंवा अकाli योनीतून पाणी सुटणे.",
    supportivePhotoAttachment: "रुग्णाच्या आजाराचा स्पष्ट फोटो जोडा:",
    photoCaptureTTS: "सूज आलेले अवयव किंवा बदललेली त्वचा दर्शवणारा फोटो काढून सहाय्य मिळवा."
  },
  ta: {
    disclaimer: "கர்ப்பகால அபாயக் குறியீடு கண்டறியும் கருவி. அவசரக் காலங்களில் உடனே மருத்துவமனைக்குச் செல்லவும்.",
    tapToSpeak: "அழுத்தி அறிகுறிகளைப் பேசவும்",
    recordingActive: "நாங்கள் கேட்கிறோம்... இப்போது பேசுங்கள்",
    snapPhoto: "அறிகுறியைப் புகைப்படம் எடுக்கவும்",
    photoAttached: "மருத்துவப் படம் வெற்றிகரமாக இணைக்கப்பட்டது",
    removePhoto: "புகைப்படத்தை நீக்குக",
    analyzeBtn: "உடல்நல அபாயத்தை இப்போது சரிபார்க்கவும்",
    analyzingText: "அபாய அறிகுறிகள் பகுப்பாய்வு செய்யப்படுகிறது...",
    startNewBtn: "அடுத்த நோயாளியைப் பரிசோதிக்கவும்",
    backBtn: "பின்னால் செல்லவும்",
    errorTitle: "மதிப்பீடு தோல்வியடைந்தது. தெளிவாகப் பேசவும் அல்லது கூடுதல் விவரங்கள் தரவும்.",
    speakAgain: "ஒலி வழிகாட்டியை மீண்டும் கேட்கவும்",
    welcomeGuide: "வரவேற்கிறோம். அறிகுறிகளைக் கூற மைக்கை அழுத்தவும் அல்லது வீக்கத்தின் புகைப்படத்தை இணைக்கவும்.",
    urgentAlert: "தாமதமின்றி உடனடியாக மருத்துவமனைக்குக் கொண்டு செல்லவும்!",
    monitorAlert: "அருகிலுள்ள மருத்துவ மனையில் விரிவான பரிசோதனை செய்யவும்!",
    routineAlert: "கர்ப்பம் பாதுகாப்பாகவும் சீராகவும் உள்ளது",
    symptomBleeding: "இரத்தப்போக்கு அல்லது சிகப்பு புள்ளிகள்",
    symptomSwelling: "கை, கால் அல்லது முகம் வீக்கம்",
    symptomHeadache: "கடுமையான தலைவலி அல்லது மங்கலான பார்வை",
    symptomBaby: "குழந்தையின் அசைவு நின்றிருப்பது",
    symptomWater: "வலி வருவதற்கு முன்பே பனிக்குட நீர் கசிதல்",
    appExplanation: "கர்ப்பகால அபாயக் குறியீடுகளைக் கண்டறிய உதவும் கருவி இது. பதிவு செய்ய மைக்கை அழுத்தவும் அல்லது 'மாதிரி முயற்சிக்கவும்' என்பதைத் தேர்ந்தெடுக்கவும்.",
    trySampleBtn: "மாதிரி முயற்சிக்கவும் ✨",
    voiceTypingUnavailable: "குரல் தட்டச்சு சேவை தற்காலிகமாக இல்லை - கீழே உள்ள விசைப்பலகையைப் பயன்படுத்தவும்",
    patientSymptomLabel: "நோயாளியின் அறிகுறிகளின் முறையான விளக்கம்:",
    textareaPlaceholder: "நோயாளியின் ஆபத்து அறிகுறிகளை நேரடியாகத் தட்டச்சு செய்ய அல்லது திருத்தவும். உரையை முழுமையாகச் சரிபார்க்கவும்...",
    reviewAndEdit: "தொடர்வதற்கு முன் மேலே உள்ள உரையைச் சரிபார்த்துத் திருத்துங்கள்",
    orTapGraphics: "அல்லது கீழே உள்ள படங்களை எளிதாகத் தொட்டுச் சேர்க்கவும்",
    tapToIncludeAlerts: "அபாயக் குறியீடுகளைச் சேர்க்க முறையே தொடுக:",
    presetWarningTTS: "வழக்கமான கர்ப்பகால அபாயக்குறியீடுகளை நேரடியாகச் சேர்க்கத் தொடுங்கள்: இரத்தப்போக்கு, வீக்கம், தலைவலி, குழந்தையின் அசைவின்மை, பனிக்குட நீர் கசிவு.",
    supportivePhotoAttachment: "நோயாளியின் மருத்துவ வழிகாட்டு ஆதாரம் (புகைப்படம்):",
    photoCaptureTTS: "வீக்கம் அல்லது தோல் நிறமாற்றம் போன்ற அறிகுறிகளைக் காட்டும் புகைப்படத்தை இணைக்கவும்."
  },
  ha: {
    disclaimer: "Kayan taimakon yanke shawara na juna biyu. A tafi asibiti da sauri idan akwai matsala.",
    tapToSpeak: "DANNA DOMIN BAYYANA MATSALOLIN",
    recordingActive: "MUNA SAURARE DA KYAU... YI MAGANA YANZU",
    snapPhoto: "DAUKI HOTON ALAMAR",
    photoAttached: "AN DORA HOTON KLINIK",
    removePhoto: "Cire Hoton",
    analyzeBtn: "BINCINKI MATSALAR LAFIYA YANZU",
    analyzingText: "Ana duba alamomin hadari ga uwa...",
    startNewBtn: "DUBA MARA LAFIYA NA GABA",
    backBtn: "Koma baya",
    errorTitle: "Gwajin bai yi nasara ba. Yi magana a sarari ko ka bayyana karin bayanai.",
    speakAgain: "Sake sauraron jagorar murya",
    welcomeGuide: "Barka da zuwa. Danna maikofon don fadin alamomin mara lafiya ko sanya hoton kumburi.",
    urgentAlert: "KA KAI ASIBITI DA GAWAWA KUMA BA TARE DA JINKIRI BA!",
    monitorAlert: "A tafi asibiti don duba lafiya daki-daki!",
    routineAlert: "Juna biyu yana cikin koshin lafiya da sauri",
    symptomBleeding: "Zubar jini ko bayyanar digo-digo na jini",
    symptomSwelling: "Kumburin kafafu, hannaye ko fuska",
    symptomHeadache: "Ciwon kai mai tsanani ko hazo ga gani",
    symptomBaby: "Baby ya daina motsi gaba daya",
    symptomWater: "Ruwan haihuwa ya balle tun kafin lokaci",
    appExplanation: "Wannan manhaja na taimaka muku gano alamun hadari lokacin juna biyu. Danna maiko don yin rikodi ko danna 'Gwada Mfari'.",
    trySampleBtn: "Gwada Mfari ✨",
    voiceTypingUnavailable: "Babu damar amfani da rubutun murya a yanzu - yi amfani da madannai na kasa",
    patientSymptomLabel: "Cikakken bayanin alamomin mara lafiya:",
    textareaPlaceholder: "Rubuta ko gyara alamomin hadari ga mai juna biyu a nan kai tsaye. Kula da rubutun da kyau...",
    reviewAndEdit: "Don Allah kalli rubutun don tabbatar da gyara kafin mu ci gaba",
    orTapGraphics: "KO KUMA ZABI WAƊANNAN ALAMOMI NA HANYAR TABABA",
    tapToIncludeAlerts: "DANNA DOMIN SHIGA DA ALAMUN HADAƘA NA MAI CIKI:",
    presetWarningTTS: "Danna kusa kusa don shigar da alamun gaggawa: zubar jini, kumburi, matsanancin ciwon kai, jariri ya daina motsi, ko ruwa broken.",
    supportivePhotoAttachment: "SANYA HOTON MATSALAR LAFIYAR MAMA:",
    photoCaptureTTS: "Saka hoton matsalar mai nuna kumburi ko sassa masu canza launi idan akwai don inganta binciken lafiya."
  }
};

export const GET_AUDIO_RECOMMENDATION_GUIDE = (
  recommendation: string,
  explanation: string,
  lang: string
): string => {
  if (lang === "hi") {
    if (recommendation === "Refer urgently") {
      return `अत्यंत आवश्यक चेतावनी! मरीज़ की स्थिति गंभीर है। तुरंत एम्बुलेंस बुलाएं या बिना कोई समय गँवाए पास के बड़े अस्पताल लेकर रवाना हों।`;
    }
    if (recommendation === "Monitor closely") {
      return `कृपया गर्भवती महिला की सेहत पर करीब से ध्यान रखें। डॉक्टर को जल्द से जल्द दिखाएं और लगातार लक्षणों की जांच करें।`;
    }
    return `महिला का स्वास्थ्य और शिशु की स्थिति सुरक्षित है। सब कुछ सामान्य और बहुत बढ़िया है। नियमित जांच कराते रहें।`;
  }
  
  if (lang === "sw") {
    if (recommendation === "Refer urgently") {
      return `Hatari kubwa sana! Mpeleke mama huyu hospitali ya rufaa haraka iwezekanavyo, usipoteze sekunde hata moja.`;
    }
    if (recommendation === "Monitor closely") {
      return `Tafadhali fuatilia kwa karibu sana maendeleo ya afya ya mama huyu, wasiliana na daktari au nenda kliniki hivi karibuni.`;
    }
    return `Mimba inaendelea vizuri na kila kitu kiko kawaida. Endelea na huduma za kawaida za kliniki ya uzazi.`;
  }

  if (lang === "es") {
    if (recommendation === "Refer urgently") {
      return `¡Atención de peligro crítico! Por favor, traslade inmediatamente a la paciente urgencias al hospital más cercano sin demora alguna.`;
    }
    if (recommendation === "Monitor closely") {
      return `Por favor, realice un control cercano de los síntomas de la gestante y consulte a su clínica local a la brevedad.`;
    }
    return `El embarazo cursa con normalidad y el bebé se encuentra saludable. Siga con los chequeos prenatales programados.`;
  }

  if (lang === "fr") {
    if (recommendation === "Refer urgently") {
      return `Urgence vitale ! Veuillez évacuer immédiatement la patiente vers l'hôpital de maternité le plus proche.`;
    }
    if (recommendation === "Monitor closely") {
      return `Surveillez attentivement la patiente et prenez rendez-vous à la clinique médicale rapidement.`;
    }
    return `La grossesse se déroule de manière saine et tout à fait normale. Poursuivez le suivi obstétrical standard.`;
  }

  if (lang === "pt") {
    if (recommendation === "Refer urgently") {
      return `Alerta de risco extremo! Encaminhe urgentemente a gestante para a emergência hospitalar de imediato.`;
    }
    if (recommendation === "Monitor closely") {
      return `Por favor, monitore os sinais com frequência e realize uma consulta médica na clínica o quanto antes.`;
    }
    return `A gestação está estável e o bebê se desenvolve perfeitamente bem. Continue o pré-natal programado.`;
  }

  if (lang === "bn") {
    if (recommendation === "Refer urgently") {
      return `মারাত্মক বিপদ সঙ্কেত! রোগীকে অবিলম্বে কোনো প্রকার দেরি না করে দ্রুত বিশেষায়িত হাসপাতালে স্থানান্তরিত করুন।`;
    }
    if (recommendation === "Monitor closely") {
      return `অনুগ্রহ করে প্রসূতি মায়ের অবস্থা গভীর পর্যবেক্ষণে রাখুন এবং ক্লিনিকে নিয়ে গিয়ে চিকিৎসকের পরামর্শ নিন।`;
    }
    return `গর্ভবতী মায়ের স্বাস্থ্য এবং গর্ভের বাচ্চার অবস্থা ভালো রয়েছে এবং সমস্ত লক্ষণ সম্পূর্ণ স্বাভাবিক।`;
  }

  if (lang === "ar") {
    if (recommendation === "Refer urgently") {
      return `خطر حرج للغاية! يجب نقل المريضة فوراً وبدون أي تأخير إلى أقرب مستشفى توليد وحالات طوارئ.`;
    }
    if (recommendation === "Monitor closely") {
      return `يرجى مراقبة وقياس المؤشرات الحيوية للحامل بدقة وبشكل مستمر وزيارة الطبيب العام قريباً لسلامتها.`;
    }
    return `الحمل سليم تماماً والنمو يسير بشكل طبيعي جداً. ننصح بمواصلة المراجعات الطبية المعتادة.`;
  }

  if (lang === "te") {
    if (recommendation === "Refer urgently") {
      return `తీవ్ర ప్రమాద సంకేతం! గర్భిణీ స్త్రీని ఏమాత్రం ఆలస్యం చేయకుండా వెంటనే సమీపంలోని పెద్ద ఆసుపత్రి అత్యవసర విభాగానికి తరలించండి.`;
    }
    if (recommendation === "Monitor closely") {
      return `దయచేసి ఆమె ఆరోగ్య పరిస్థితిని ప్రతి నిమిషం నిఘాలో ఉంచండి మరియు త్వరలోనే క్లినిక్ వైద్యుడి ద్వారా పరీక్షలు చేయించండి.`;
    }
    return `గర్భవతి ఆరోగ్యం చాలా బాగుంది మరియు శిశువు పెరుగుదల సురక్షితంగా ఉంది. సాధారణ వైద్య పరీక్షలను కొనసాగించండి.`;
  }

  if (lang === "vi") {
    if (recommendation === "Refer urgently") {
      return `Nguy kịch nghiêm trọng! Hãy nhanh chóng chuyển sản phụ cấp cứu đến bệnh viện chuyên khoa trung ương ngay tức thì.`;
    }
    if (recommendation === "Monitor closely") {
      return `Vui lòng giám sát liên tục các chuyển biến lâm sàng và đưa bệnh nhân đi khám chuyên khoa sớm nhất.`;
    }
    return `Sức khỏe của mẹ và bé hoàn toàn ổn định bình thường. Tiếp tục tuân thủ lịch khám thai định kỳ theo quy chuẩn.`;
  }

  if (lang === "tr") {
    if (recommendation === "Refer urgently") {
      return `Kritik acil durum uyarısı! Hastayı kesinlikle geciktirmeden derhal en yakın tam teşekküllü hastaneye sevk edin.`;
    }
    if (recommendation === "Monitor closely") {
      return `Lütfen gebeyi çok yakından gözlemleyin ve en kısa sürede detaylı kontrol için bir kliniğe götürün.`;
    }
    return `Gebelikte her şey yolunda ve sağlıklı görünmektedir. Rutin doktor randevularına devam edebilirsiniz.`;
  }

  if (lang === "ur") {
    if (recommendation === "Refer urgently") {
      return `شدید خطرے کی وارننگ! زچگی کی حالت تشویشناک ہے۔ براہ کرم مریضہ کو بغیر کسی تاخیر کے فوراً قریبی ہسپتال منتقل کریں۔`;
    }
    if (recommendation === "Monitor closely") {
      return `براہ کرم مریضہ کی صحت کا قریبی جائزہ لیں اور جلد از جلد کسی مستند ڈاکٹر سے تفصیلی معائنہ کروائیں۔`;
    }
    return `حمل بالکل محفوظ ہے اور بچے کی نشوونما نارمل ہے۔ باقاعدگی سے معمول کا طبی معائنہ کرواتی رہیں۔`;
  }

  if (lang === "mr") {
    if (recommendation === "Refer urgently") {
      return `अत्यंत गंभीर इशारा! गरोदर मातेची स्थिती चिंताजनक आहे. कृपया वेळ न घालवता त्वरित जवळच्या रुग्णालयात दाखल करा.`;
    }
    if (recommendation === "Monitor closely") {
      return `कृपया मातेच्या प्रकृतीवर बारकाईने लक्ष ठेवा आणि त्वरित डॉक्टरांचा सल्ला घेऊन सविस्तर तपासणी करा.`;
    }
    return `गरोदरपण सुरक्षित असून बाळाचा विकास सामान्य आहे. नियमित वैद्यकीय तपासणी सुरू ठेवावी.`;
  }

  if (lang === "ta") {
    if (recommendation === "Refer urgently") {
      return `அதிதீவிர அபாய எச்சரிக்கை! கர்ப்பிணியின் நிலை கவலைக்கிடமாக உள்ளது. தாமதமின்றி உடனடியாக அருகிலுள்ள பிரசவ அவசர சிகிச்சை பிரிவுக்கு கொண்டு செல்லுங்கள்.`;
    }
    if (recommendation === "Monitor closely") {
      return `தயவுசெய்து கர்ப்பிணியின் அறிகுறிகளைத் தொடர்ந்து கண்காணித்து, விரைவில் மருத்துவரிடம் விரிவான பரிசோதனைக்கு அழைத்துச் செல்லுங்கள்.`;
    }
    return `கர்ப்பம் மிகவும் பாதுகாப்பாகவும் சீராகவும் உள்ளது. வழக்கமான மகப்பேறு கால மருத்துவ பரிசோதனைகளைத் தொடரவும்.`;
  }

  if (lang === "ha") {
    if (recommendation === "Refer urgently") {
      return `Gargaɗi mai tsanani! Yanayin juna biyu yana cikin haɗari. Don Allah a kai mara lafiyar asibitin gaggawa maza-maza ba tare da jinkiri ba.`;
    }
    if (recommendation === "Monitor closely") {
      return `A kula da yanayin lafiyar ta sosai, sannan a tsara ganawa da likita don duba ta daki-daki cikin gaggawa.`;
    }
    return `Juna biyu yana tafiya daidai kuma lafiyar jariri tana da kyau. A ci gaba da zuwa asibiti na yau da kullum.`;
  }

  // Default English fallback
  if (recommendation === "Refer urgently") {
    return `Critical urgent risk warning! Please refer the patient urgently to the nearest maternal emergency hospital without any delay.`;
  }
  if (recommendation === "Monitor closely") {
    return `Please monitor the patient closely and schedule a comprehensive clinical review with a physician very soon.`;
  }
  return `The pregnancy is perfectly stable and developing normally. Please proceed with routine standard healthcare options.`;
};

export const whileYouWaitLabels: Record<string, { title: string; subtitle: string; mainSpoken: string }> = {
  en: {
    title: "While You Wait",
    subtitle: "Simple, safe support steps while awaiting transfer",
    mainSpoken: "Get to a facility as fast as possible and keep monitoring on the way."
  },
  hi: {
    title: "जब तक आप प्रतीक्षा कर रहे हैं",
    subtitle: "मरीज को स्थानांतरित करने की व्यवस्था करते समय सरल और सुरक्षित कदम",
    mainSpoken: "जितनी जल्दी हो सके किसी स्वास्थ्य केंद्र पर पहुँचें और रास्ते में निगरानी जारी रखें।"
  },
  sw: {
    title: "Wakati Ukisubiri",
    subtitle: "Hatua rahisi na salama za kuchukua wakati mnasubiri usafiri",
    mainSpoken: "Nenda kwenye kituo cha afya haraka iwezekanavyo na uendelee kumchunguza njiani."
  },
  es: {
    title: "Mientras Espera",
    subtitle: "Pasos simples y seguros mientras organiza el traslado",
    mainSpoken: "Llegue a un centro médico lo más rápido posible y continúe vigilando en el camino."
  },
  fr: {
    title: "Pendant l'attente",
    subtitle: "Mesures simples et sûres en attendant le transfert",
    mainSpoken: "Rendez-vous dans un établissement de santé le plus vite possible et continuez la surveillance en chemin."
  },
  pt: {
    title: "Enquanto Espera",
    subtitle: "Ações simples e seguras durante o aguardo da transferência",
    mainSpoken: "Vá para um hospital o mais rápido possível e continue monitorando no caminho."
  },
  bn: {
    title: "অপেক্ষার সময় করণীয়",
    subtitle: "হাসপাতালে স্থানান্তরের ব্যবস্থা করার সময় সাধারণ ও নিরাপদ পদক্ষেপ",
    mainSpoken: "যত দ্রুত সম্ভব কোনো স্বাস্থ্য কেন্দ্রে যান এবং পথে রোগীকে পর্যবেক্ষণ করতে থাকুন।"
  },
  ar: {
    title: "أثناء فترة الانتظار",
    subtitle: "خطوات دعم بسيطة وآمنة أثناء انتظار النقل",
    mainSpoken: "الذهاب إلى المنشأة الطبية بأسرع ما يمكن ومواصلة المراقبة في الطريق."
  },
  te: {
    title: "వేచి ఉన్న సమయంలో",
    subtitle: "రోగిని తరలించే లోపు తీసుకోవలసిన సురక్షితమైన జాగ్రత్తలు",
    mainSpoken: "వీలైనంత త్వరగా ఆసుపత్రికి చేరుకోండి మరియు దారిలో నిరంతరం గమనించండి."
  },
  vi: {
    title: "Trong Lúc Chờ Đợi",
    subtitle: "Các bước hỗ trợ đơn giản và an toàn trong khi chờ chuyển vị",
    mainSpoken: "Đến cơ sở y tế nhanh nhất có thể và tiếp tục cuộc theo dõi trên đường đi."
  },
  tr: {
    title: "Beklerken Yapılması Gerekenler",
    subtitle: "Sevk beklenirken alınacak basit ve güvenli tedbirler",
    mainSpoken: "En kısa sürede bir sağlık kuruluşuna ulaşın ve yolda hastayı izlemeye devam edin."
  },
  ur: {
    title: "انتظار کے دوران",
    subtitle: "مریضہ کی منتقلی کے انتظار کے دوران آسان اور محفوظ اقدامات",
    mainSpoken: "جلد از جلد کسی طبی مرکز پر پہنچیں اور راستے میں نگرانی جاری رکھیں۔"
  },
  mr: {
    title: "प्रतीक्षा करत असताना",
    subtitle: "रुग्णाला हलवण्याची व्यवस्था करत असताना सोपे आणि सुरक्षित उपाय",
    mainSpoken: "लवकरात लवकर रुग्णालयात पोहोचा आणि वाटेत देखरेख सुरू ठेवा."
  },
  ta: {
    title: "காத்திருக்கும் போது செய்ய வேண்டியவை",
    subtitle: "நோயாளி இடமாற்றத்தை எதிர்நோக்கி காத்திருக்கும் போது எளிய மற்றும் பாதுகாப்பான நடவடிக்கைகள்",
    mainSpoken: "சிகிச்சை மையத்திற்கு விரைவாகச் செல்லுங்கள், வழியில் கண்காணித்துக் கொண்டே இருங்கள்."
  },
  ha: {
    title: "Yayin da Kuke Jira",
    subtitle: "Matakai masu sauƙi da aminci kafin a canza wurin jiyya",
    mainSpoken: "Ku isa asibiti ko ina da sauri sannan ku ci gaba da duba lafiya a kan hanya."
  }
};

export const whileYouWaitSteps = [
  {
    id: "stay-with-patient",
    iconName: "Heart",
    texten: "Stay with the patient.",
    texthi: "मरीज के साथ ही बने रहें।",
    textsw: "Baki karibu na mgonjwa wakati wote.",
    textes: "Quédese con la paciente en todo momento.",
    textfr: "Restez auprès de la patiente à tout moment.",
    textpt: "Fique com a paciente o tempo todo.",
    textbn: "রোগীর সাথেই থাকুন সবসময়।",
    textar: "البقاء مع المريضة في جميع الأوقات.",
    textte: "రోగి వద్దే ఉండండి.",
    textvi: "Luôn ở bên cạnh sản phụ.",
    texttr: "Hastanın yanından hiç ayrılmayın.",
    textur: "ہر وقت مریضہ کے ساتھ رہیں۔",
    textmr: "रुग्णासोबतच राहा.",
    textta: "நோயாளி உடனே இருங்கள்.",
    textha: "A kasance tare da mai lafiya kullum."
  },
  {
    id: "keep-calm-warm",
    iconName: "Sun",
    texten: "Keep her calm and warm.",
    texthi: "उन्हें शांत और गर्म रखें।",
    textsw: "Msaidie atulie na uweke joto.",
    textes: "Manténgala tranquila y abrigada.",
    textfr: "Gardez-la calme et au chaud.",
    textpt: "Mantenha-a calma e aquecida.",
    textbn: "তাঁके शांत व उष्ण रखिए।",
    textar: "الحفاظ عليها هادئة ودافئة.",
    textte: "ఆమెను ప్రశాంతంగా మరియు వెచ్చగా ఉంచండి.",
    textvi: "Giữ sản phụ bình tĩnh và ấm áp.",
    texttr: "Onu sakin ve sıcak tutun.",
    textur: "انہیں پرسکون اور گرم رکھیں۔",
    textmr: "त्यांना शांत आणि उबदार ठेवा.",
    textta: "அவரை அமைதியாகவும் கதகதப்பாகவும் வைத்திருங்கள்.",
    textha: "A sanyata natsu sannan a sa mata dumi."
  },
  {
    id: "lie-left-side",
    iconName: "ArrowLeftCircle",
    texten: "Help her lie on her left side.",
    texthi: "मरीज को बाईं करवट पर लेटने में मदद करें।",
    textsw: "Msaidie alalie upande wake wa kushoto.",
    textes: "Ayúdela a acostarse sobre su lado izquierdo.",
    textfr: "Aidez-la à s'allonger sur le côté gauche.",
    textpt: "Ajude-a a deitar-se de lado esquerdo.",
    textbn: "তাঁকে বাঁ-দিকে ফিরে শুতে সাহায্য করুন।",
    textar: "مساعدتها على الاستلقاء على جانبها الأيسر.",
    textte: "ఆమెను ఎడम చేతి వైపు పడుకోబెట్టడానికి సహాయం చేయండి.",
    textvi: "Giúp sản phụ nằm nghiêng bên trái.",
    texttr: "Sol tarafına yatmasına yardımcı olun.",
    textur: "انہیں بائیں کروٹ لیٹنے میں مدد کریں۔",
    textmr: "त्यांना डाव्या कुशीवर झोपण्यास मदत करा.",
    textta: "அவரை இடது பக்கமாக படுக்க வைக்க உதவுங்கள்.",
    textha: "A taimaka mata ta kwanta a gefen hagu."
  },
  {
    id: "watch-breathing-bleeding",
    iconName: "Eye",
    texten: "Keep watching her breathing and bleeding.",
    texthi: "उनकी सांस लेने की गति और रक्तस्राव पर लगातार नजर रखें।",
    textsw: "Endelea kuangalia kupumua na kuvuja kwake damu.",
    textes: "Siga vigilando su respiración y cualquier sangrado.",
    textfr: "Surveillez sa respiration et tout saignement.",
    textpt: "Monitore sua respiração e qualquer sangramento.",
    textbn: "তার শ্বাসকষ্ট এবং রক্তক্ষরণ পর্যবেক্ষণ করতে থাকুন।",
    textar: "الاستمرار في مراقبة تنفسها والنزيف.",
    textte: "ఆమె శ్వాసక్రియ మరియు రక్తస్రావాన్ని గమనిస్తూ ఉండండి.",
    textvi: "Theo dõi nhịp thở và chảy máu của sản phụ.",
    texttr: "Nefes alışını ve kanamasını izlemeye devam edin.",
    textur: "ان کی سانس لینے اور خون بہنے کی نگرانی کرتے رہیں۔",
    textmr: "त्यांच्या श्वासोच्छवासावर आणि रक्तस्त्रावर बारीक लक्ष ठेवा.",
    textta: "அவரது மூச்சு மற்றும் இரத்தப்போக்கை தொடர்ந்து கவனியுங்கள்.",
    textha: "A ci gaba da lura da numfashinta da zubar jini."
  },
  {
    id: "arrange-transport",
    iconName: "Truck",
    texten: "Arrange transport now.",
    texthi: "अस्पताल के वाहन या एम्बुलेंस का प्रबंध अभी करें।",
    textsw: "Andaa usafiri sasa hivi.",
    textes: "Organice el transporte de inmediato.",
    textfr: "Organisez le transport dès maintenant.",
    textpt: "Providencie transporte imediatamente.",
    textbn: "এখনই যাতায়াতের সুব্যবস্থা করুন।",
    textar: "ترتيب النقل الآن.",
    textte: "వెంటనే ప్రయాణ సౌకర్యాన్ని ఏర్పాటు చేయండి.",
    textvi: "Sắp xếp phương tiện vận chuyển ngay lập tức.",
    texttr: "Ulaşımı hemen organize edin.",
    textur: "ابھی ٹرانسپورٹ کا انتظام کریں۔",
    textmr: "ताबडतोब वाहनाची सोय करा.",
    textta: "போக்குவரத்தை உடனே ஏற்பாடு செய்யுங்கள்.",
    textha: "A shirya musu abin hawa yanzu haka."
  },
  {
    id: "recheck-worsens",
    iconName: "AlertCircle",
    texten: "Re-check if anything worsens.",
    texthi: "यदि स्थिति थोड़ी भी बिगड़ती है, तो तुरंत फिर से जांचें।",
    textsw: "Angalia tena kama hali yake inakuwa mbaya zaidi.",
    textes: "Vuelva a verificar si alguna condición empeora.",
    textfr: "Réévaluez immédiatement si son état s'aggrave.",
    textpt: "Verifique novamente se houver qualquer piora.",
    textbn: "অবস্থার অবনতি হলে পুনরায় পরীক্ষা করুন।",
    textar: "إعادة الفحص في حال تدهور الوضع.",
    textte: "పరిస్థితి మరింత క్షీణిస్తే మళ్లీ తనిఖీ చేయండి.",
    textvi: "Kiểm tra lại ngay lập tức nếu tình trạng xấu đi.",
    texttr: "Hastanın durumu kötüleşirse tekrar kontrol edin.",
    textur: "اگر حالت بگڑتی ہے تو دوبارہ چیک کریں۔",
    textmr: "परिस्थिती बिघडल्यास पुन्हा तपासा.",
    textta: "நிலைமை மோசமடைந்தால் மீண்டும் சரிபார்க்கவும்.",
    textha: "Sake dubawa idan wani abu ya sake lalacewa."
  }
];

export const GET_SPOKEN_SUMMARY_SCRIPT = (result: any, lang: string): string => {
  if (!result) return "";
  
  const PREFIXES: Record<string, { report: string; rec: string; danger: string; reason: string; action: string }> = {
    en: { report: "Medical Referral Summary.", rec: "Triage level:", danger: "Danger signs:", reason: "Clinical reason:", action: "Required action:" },
    hi: { report: "चिकित्सीय रेफरल रिपोर्ट।", rec: "मरीज की श्रेणी:", danger: "खतरे के लक्षण:", reason: "आकलन कारण:", action: "जरूर निर्देश:" },
    sw: { report: "Taarifa ya rufaa ya kliniki.", rec: "Kiwango cha hatari:", danger: "Dalili za hatari:", reason: "Sababu ya kliniki:", action: "Hatua ya kuchukua:" },
    es: { report: "Informe clínico de referencia.", rec: "Nivel de riesgo:", danger: "Signos de peligro:", reason: "Razón clínica:", action: "Acción requerida:" },
    fr: { report: "Rapport de référence clinique.", rec: "Niveau de tri:", danger: "Signes de danger:", reason: "Raison médicale:", action: "Mesure requise:" },
    pt: { report: "Relatório de encaminhamento clínico.", rec: "Nível de triagem:", danger: "Sinais de gravidade:", reason: "Razão clínica:", action: "Ação necessária:" },
    bn: { report: "চিকিৎসাগত স্থানান্তর রিপোর্ট।", rec: "ত্রিশ্রেণী স্তর:", danger: "বিপদের লক্ষণ:", reason: "মূল্যায়ন কারণ:", action: "করণীয় পদক্ষেপ:" },
    ar: { report: "تقرير الإحالة الطبية.", rec: "مستوى الفرز:", danger: "علامات الخطر:", reason: "السبب الطبي:", action: "الإجراء المطلوب:" },
    te: { report: "వైద్యుని సిఫార్సు నివేదిక.", rec: "చికిత్స ప్రాధాన్యత:", danger: "ప్రమాద సంకేతాలు:", reason: "వైద్య కారణం:", action: "చేయవలసిన చర్య:" },
    vi: { report: "Báo cáo chuyển tuyến y tế.", rec: "Mức độ phân loại:", danger: "Dấu hiệu nguy hiểm:", reason: "Lý do lâm sàng:", action: "Hành động yêu cầu:" },
    tr: { report: "Klinik sevk raporu.", rec: "Triyaj durumu:", danger: "Tehlike bulguları:", reason: "Klinik neden:", action: "Yapılması gereken:" },
    ur: { report: "طبی ریفرل رپورٹ۔", rec: "مریضہ کی ترجیحی درجہ بندی:", danger: "خطرے کی علامات:", reason: "طبی وجہ:", action: "ضروری اقدام:" },
    mr: { report: "वैद्यकीय संदर्भ अहवाल।", rec: "तपासणी स्तर:", danger: "धोक्याची चिन्हे:", reason: "वैद्यकीय कारण:", action: "घ्यावयाची कृती:" },
    ta: { report: "மருத்துவ பரிசோதனை அறிக்கை.", rec: "சிகிச்சை முன்னுரிமை:", danger: "ஆபத்து அறிகுறிகள்:", reason: "மருத்துவக் காரணம்:", action: "மேற்கொள்ள வேண்டிய நடவடிக்கை:" },
    ha: { report: "Rahoton tura asibiti na gaggawa.", rec: "Matakin hadari:", danger: "Alamomin hadari:", reason: "Hujjojin lafiyar uwa:", action: "Matakin gaggawa:" }
  };

  const p = PREFIXES[lang] || PREFIXES.en;
  
  const recMap: Record<string, string> = {
    en: result.recommendation === "Refer urgently" ? "Refer urgently" : (result.recommendation === "Monitor closely" ? "Monitor closely" : "Routine"),
    hi: result.recommendation === "Refer urgently" ? "तुरंत अस्पताल रेफर करें" : (result.recommendation === "Monitor closely" ? "नजदीकी निगरानी रखें" : "सामान्य स्वास्थ्य"),
    sw: result.recommendation === "Refer urgently" ? "Ruhusu rufaa haraka" : (result.recommendation === "Monitor closely" ? "Fuatilia kwa karibu" : "Kawaida stable"),
    es: result.recommendation === "Refer urgently" ? "Remitir urgentemente" : (result.recommendation === "Monitor closely" ? "Monitorear de cerca" : "Rutina normal"),
    fr: result.recommendation === "Refer urgently" ? "Référer d'urgence" : (result.recommendation === "Monitor closely" ? "Surveiller de près" : "Routine standard"),
    pt: result.recommendation === "Refer urgently" ? "Encaminhar com urgência" : (result.recommendation === "Monitor closely" ? "Monitorar de perto" : "Rotina estável"),
    bn: result.recommendation === "Refer urgently" ? "জরুরী স্থানান্তর করুন" : (result.recommendation === "Monitor closely" ? "গভীর পর্যবেক্ষণ করুন" : "স্বাভাবিক রুটিন"),
    ar: result.recommendation === "Refer urgently" ? "يحال للمستشفى عاجلا" : (result.recommendation === "Monitor closely" ? "تراقب بدقة" : "حالة اعتيادية"),
    te: result.recommendation === "Refer urgently" ? "వెంటనే ఆసుపత్రికి వెళ్ళండి" : (result.recommendation === "Monitor closely" ? "దగ్గరగా పరిశీలించండి" : "సాధారణ ఆరోగ్యం"),
    vi: result.recommendation === "Refer urgently" ? "Chuyển viện khẩn cấp" : (result.recommendation === "Monitor closely" ? "Theo dõi sát sao" : "Thông thường"),
    tr: result.recommendation === "Refer urgently" ? "Acilen sevk edin" : (result.recommendation === "Monitor closely" ? "Yakından takip edin" : "Rutin kontrol"),
    ur: result.recommendation === "Refer urgently" ? "فوری ہسپتال ریفر کریں" : (result.recommendation === "Monitor closely" ? "قریबी جائزہ لیں" : "معمول کے مطابق"),
    mr: result.recommendation === "Refer urgently" ? "तातडीने रेफर करा" : (result.recommendation === "Monitor closely" ? "बारीक लक्ष ठेवा" : "सामान्य रुटिन"),
    ta: result.recommendation === "Refer urgently" ? "உடனடியாக பரிந்துரைக்கவும்" : (result.recommendation === "Monitor closely" ? "நெருக்கமாக கண்காணிக்கவும்" : "சாதாரண நிலை"),
    ha: result.recommendation === "Refer urgently" ? "Tura asibiti gaggawa" : (result.recommendation === "Monitor closely" ? "A kula da ita kusa kusa" : "Lafiya kalau")
  };

  const recVal = recMap[lang] || recMap.en;
  const dangerSigns = result.dangerSignsText || (lang === "hi" ? "कोई खतरे का निशान नहीं" : "None detected");
  const clinicalReason = result.reason || result.explanation || "";
  const recommendedAction = result.actionLine || "";

  let speech = `${p.report} ${p.rec} ${recVal}. ${p.danger} ${dangerSigns}. ${p.reason} ${clinicalReason}. ${p.action} ${recommendedAction}.`;
  
  if (result.recommendation === "Refer urgently") {
    const mainSpokenMsg = whileYouWaitLabels[lang]?.mainSpoken || whileYouWaitLabels.en.mainSpoken;
    const titleLabel = whileYouWaitLabels[lang]?.title || whileYouWaitLabels.en.title;
    speech += ` ${titleLabel}: ${mainSpokenMsg}. `;
    
    whileYouWaitSteps.forEach((step, idx) => {
      const stepText = (step as any)[`text${lang}`] || step.texten;
      speech += ` ${idx + 1}: ${stepText}.`;
    });
  }

  if (result.clarifyingQuestion && result.clarifyingQuestion.trim().length > 0) {
    const qPrefix = lang === "hi" ? "कृपया इस सवाल का जवाब दें: " : 
                    lang === "sw" ? "Tafadhali jibu swali hili kuweka wazi: " : 
                    lang === "es" ? "Por favor responda a esta pregunta aclaratoria: " : 
                    "Please answer this clarifying question: ";
    speech += ` ${qPrefix} ${result.clarifyingQuestion}`;
  }

  return speech;
};

export const GET_AUDIO_INSTRUCTION_GUIDE = (lang: string): string => {
  if (lang === "hi") {
    return "गर्भवती माता जोख़िम सहायता में आपका स्वागत है। लक्षण बताने के लिए माइक बटन दबाकर बोलें, या खतरे के निशान की फोटो खींचें। संदेश सुनने के लिए यहाँ क्लिक करें।";
  }
  if (lang === "sw") {
    return "Karibu kwenye msaidizi wa afya ya uzazi. Bonyeza kitufe kikubwa cha kurekodi kueleza dalili za mgonjwa au piga picha.";
  }
  if (lang === "es") {
    return "Bienvenida al asistente de embarazo rural. Presione el botón del micrófono para describir los síntomas o tome una foto de los signos visuales de peligro.";
  }
  if (lang === "fr") {
    return "Bienvenue sur l'assistance obstétricale. Touchez le bouton micro pour décrire les symptômes ou photographiez les signes de danger.";
  }
  if (lang === "pt") {
    return "Bem-vinda ao auxílio de vigilância materna. Toque no microfone para descrever possíveis queixas ou fotografe sinais de gravidade.";
  }
  if (lang === "bn") {
    return "গর্ভবতী ঝুঁকি বিশ্লেষণ সহায়িকায় স্বাগতম। রোগীর লক্ষণ বলতে নীল বৃত্তে চাপুন, অথবা বিপদ চিহ্নের ছবি তুলুন।";
  }
  if (lang === "ar") {
    return "مرحباً بك في نظام فرز الحوامل الميداني. اضغط على الميكروفون وسجل شكوى المريضة، أو التقط صورة مقربة للمشكلة.";
  }
  if (lang === "te") {
    return "గర్భిణీ ఆరోగ్య సహకార వేదికకు స్వాగతం. రోగి సమస్యలను మాట్లాడడానికి మైక్రోఫోన్ నొక్కండి లేదా అనారోగ్య ఫోటో చేర్చండి.";
  }
  if (lang === "vi") {
    return "Chào mừng đến với hệ thống triage thai sản lưu động. Nhấn nút ghi âm để mô tả bệnh lý hoặc chụp ảnh yếu tố nguy cơ.";
  }
  if (lang === "tr") {
    return "Annelik acil durum yardım sistemine hoş geldiniz. Hastanın şikayetini kaydetmek için mikrofona basın veya bir tehlike görseli çekin.";
  }
  if (lang === "ur") {
    return "حمل اور زچگی کے ہنگامی معاونت میں خوش آمدید۔ مریضہ کے علامات بتانے کے لئے مائیک کا بٹن دبا کر بولیں، یا خطرے کی علامت کی تصویر منسلک کریں۔";
  }
  if (lang === "mr") {
    return "माता व बाल आरोग्य मदत प्रणालीमध्ये आपले स्वागत आहे. लक्षणे सांगण्यासाठी कृपया माईकचे बटण दाबा आणि बोला किंवा सूज असलेला फोटो काढा.";
  }
  if (lang === "ta") {
    return "தாய்மார்கள் அவசர மருத்துவ உதவிக்கு வரவேற்கிறோம். அறிகுறிகளைக் கூற மைக் பொத்தானை அழுத்தவும் அல்லது வீக்கத்தின் புகைப்படத்தை இணைக்கவும்.";
  }
  if (lang === "ha") {
    return "Barka da zuwa manhajar taimakon juna biyu. Danna maikofon don faɗin alamomin juna biyu ko sanya hoton haɗari.";
  }
  return "Welcome to rural maternal triage help. Tap the audio button to record symptoms or take a photo of observed warning signs.";
};
