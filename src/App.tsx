import React, { useState, useEffect } from "react";
import { SymptomInput } from "./components/SymptomInput";
import { AnalysisResult } from "./components/AnalysisResult";
import { SymptomAnalysisResult } from "./types";
import { TRANSLATIONS, LANGUAGES, GET_AUDIO_RECOMMENDATION_GUIDE, GET_AUDIO_INSTRUCTION_GUIDE, GET_SPOKEN_SUMMARY_SCRIPT } from "./translations";
import { Volume2 } from "lucide-react";
import { SetupWizard } from "./components/SetupWizard";
import { COUNTRIES } from "./data/countries";

// Custom OBalert minimal brand crest and wordmark based exactly on logo attachment
const OBalertLogo = ({ size = "normal" }: { size?: "normal" | "header" | "splash" }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center select-none animate-fade-in" id="obalert-brand-logo">
      {/* Radiant Crest Symbol */}
      <div className="relative flex items-center justify-center">
        <svg 
          className="text-brand-amethyst mb-1.5 shrink-0" 
          style={{ 
            width: size === "splash" ? "6.5rem" : size === "header" ? "3.2rem" : "2.5rem", 
            height: size === "splash" ? "6rem" : size === "header" ? "2.6rem" : "2.1rem" 
          }}
          viewBox="0 0 100 90" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base convergence point at (50, 82) */}
          {/* Central vertical stem */}
          <line 
            x1="50" y1="82" x2="50" y2="44" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          
          {/* Symmetrical elegant outward curved paths exact trace from screenshot */}
          {/* Inner Left */}
          <path 
            d="M 50 82 C 43 62 37 50 35 40" 
            stroke="currentColor" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            fill="none" 
          />
          
          {/* Outer Left */}
          <path 
            d="M 50 82 C 37 68 25 56 23 46" 
            stroke="currentColor" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            fill="none" 
          />
          
          {/* Inner Right */}
          <path 
            d="M 50 82 C 57 62 63 50 65 40" 
            stroke="currentColor" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            fill="none" 
          />
          
          {/* Outer Right */}
          <path 
            d="M 50 82 C 63 68 75 56 77 46" 
            stroke="currentColor" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            fill="none" 
          />

          {/* Floating dot exactly on top of central stem mirroring user design */}
          <circle cx="50" cy="29" r="3.6" fill="currentColor" />

          {/* Animated Spring of Life Spritzing Droplets (Visible in Splash for beautiful spring of life /quelle vibe) */}
          {size === "splash" && (
            <>
              {/* Central spritz bubble straight up */}
              <circle cx="50" cy="29" r="2.2" fill="currentColor" className="animate-spritz-up" />
              {/* Left-inner spritz bubble */}
              <circle cx="35" cy="40" r="1.8" fill="currentColor" className="animate-spritz-left-inner" />
              {/* Left-outer spritz bubble */}
              <circle cx="23" cy="46" r="1.8" fill="currentColor" className="animate-spritz-left-outer" />
              {/* Right-inner spritz bubble */}
              <circle cx="65" cy="40" r="1.8" fill="currentColor" className="animate-spritz-right-inner" />
              {/* Right-outer spritz bubble */}
              <circle cx="77" cy="46" r="1.8" fill="currentColor" className="animate-spritz-right-outer" />
            </>
          )}
        </svg>
      </div>
      
      {/* OBalert wordmark with loose high-end letter-spacing scaling */}
      <div 
        className="font-sans font-light text-brand-amethyst select-none leading-none mt-2"
        style={{ 
          fontSize: size === "splash" ? "2.6rem" : size === "header" ? "1.75rem" : "1.4rem",
          letterSpacing: size === "splash" ? "0.45em" : "0.38em",
          marginRight: size === "splash" ? "-0.45em" : "-0.38em"
        }}
      >
        OBalert
      </div>
      
      {/* by quelle secondary subtitling */}
      <div 
        className="font-sans font-light lowercase mt-2"
        style={{ 
          fontSize: size === "splash" ? "0.78rem" : size === "header" ? "0.62rem" : "0.52rem",
          letterSpacing: size === "splash" ? "0.48em" : "0.42em",
          marginRight: size === "splash" ? "-0.48em" : "-0.42em",
          color: "rgba(125, 143, 250, 0.85)" /* classy periwinkle with elegant opacity */
        }}
      >
        by quelle
      </div>
    </div>
  );
};

// High-end medical progress animation during Gemini call
const TriageLoadingScreen = ({ language }: { language: string }) => {
  const [dots, setDots] = useState("");
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    const loaderInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(loaderInterval);
  }, []);

  return (
    <div className="py-14 px-6 flex flex-col items-center justify-center gap-6 animate-pulse text-center select-none">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Spinning track ring */}
        <div className="absolute w-20 h-20 rounded-full border-4 border-brand-lavender border-t-brand-amethyst animate-spin" />
        <div className="absolute w-14 h-14 rounded-full bg-brand-petal border shadow-xs flex items-center justify-center">
          <svg className="w-6 h-6 text-brand-amethyst animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21C16.4183 21 20 17.5817 20 13.5C20 9 12 3 12 3C12 3 4 9 4 13.5C4 17.5817 7.41828 21 12 21Z" />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-base font-bold text-brand-plum uppercase tracking-widest font-serif leading-none">
          {t.analyzingText}
        </h3>
        <p className="text-[10px] text-brand-dusty font-black uppercase tracking-widest leading-none">
          Verifying WHO Danger Indexes{dots}
        </p>
      </div>
      
      <div className="max-w-[85%] text-[10px] text-brand-dusty font-bold italic leading-relaxed">
        {language === 'hi' ? 'सटीक सलाह के लिए खतरे के लक्षणों की चिकित्सकीय जांच की जा रही है। कृपया प्रतीक्षा करें।' : 
         language === 'sw' ? 'Mifumo ya afya inachanganua herufi na picha... Tafadhali subiri.' :
         language === 'es' ? 'Evaluando síntomas e imágenes contra bases obstétricas... Por favor espere.' :
         'Analyzing clinical symptoms against obstetric standards. Please wait.'}
      </div>
    </div>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashZoom, setSplashZoom] = useState<boolean>(false);
  const [splashFade, setSplashFade] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("en");
  const [symptoms, setSymptoms] = useState<string>("");
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<SymptomAnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  
  // Track currently active spoken text globally for replay speaker icon on any screen
  const [activeAudioText, setActiveAudioText] = useState<string>("");

  const [country, setCountry] = useState<string>(() => {
    try {
      return localStorage.getItem("chw_app_country_v3") || "IN";
    } catch {
      return "IN";
    }
  });
  const [showSetupWizard, setShowSetupWizard] = useState<boolean>(false);
  const [showLanguagePicker, setShowLanguagePicker] = useState<boolean>(false);

  // Controls App-opening animated splash screen fading transition 
  useEffect(() => {
    // Stage 1: Zoom in the globe and logo artwork (traveling-in camera effect)
    const zoomTimer = setTimeout(() => {
      setSplashZoom(true);
    }, 1800);

    // Stage 2: Gentle fade-out of the white background mask
    const fadeTimer = setTimeout(() => {
      setSplashFade(true);
    }, 2250);

    // Stage 3: Fully unmount splash screen from DOM and triggers Country/Language selection popup
    const removeTimer = setTimeout(() => {
      setShowSplash(false);
      setShowSetupWizard(true);
    }, 2950);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const loadingTexts: Record<string, string> = {
    en: "Analyzing clinical symptoms against obstetric standards. Please wait.",
    hi: "चिकित्सीय लक्षणों की जांच की जा रही है। कृपया प्रतीक्षा करें।",
    sw: "Uchunguzi wa kliniki unaendelea. Tafadhali subiri kidogo.",
    es: "Analizando síntomas obstétricos. Por favor espere.",
    fr: "Analyse clinique en cours. Veuillez patienter.",
    pt: "Analisando sintomas clínicos. Por favor, aguarde.",
    bn: "লक्षण विश्लेषण করা হচ্ছে। একটু অপেক্ষা করুন।",
    ar: "يجري فحص الأعراض الطبية. الرجاء الانتظار.",
    te: "వైద్య సంకేతాల పరిశీలన జరుగుతోంది. దయచేసి వేచి ఉండండి.",
    vi: "Đang phân tích các dấu hiệu lâm sàng. Vui lòng đợi.",
    tr: "Tehlike bulguları analiz ediliyor. Lütfen bekleyin.",
    ur: "طبی معائنہ جاری ہے۔ براہ کرم تھوڑا انتظار فرمائیں۔",
    mr: "लक्षणे तपासली जात आहेत. कृपया थोडी वाट पहा.",
    ta: "அறிகுறிகள் பகுப்பாய்வு செய்யப்படுகிறது. தயவுசெய்து காத்திருக்கவும்.",
    ha: "Ana binciken alamomin gaggawa. Jira kadan don Allah."
  };

  const errorTexts: Record<string, string> = {
    en: "Clinical verification failed. Please check medical details and try again.",
    hi: "जांच असफल रही। कृपया साफ़ आवाज में बोलें या दोबारा प्रयास करें।",
    sw: "Uchunguzi haukufanikiwa. Tafadhali ongea kwa sauti wazi au jaribu tena.",
    es: "Verificación fallida. Hable con claridad o intente de nuevo.",
    fr: "Échec de l'évaluation clinique. Veuillez parler clairement et réessayer.",
    pt: "Falha na análise. Fale com clareza ou tente novamente.",
    bn: "মূল্যায়ন ব্যর্থ হয়েছে। পরিষ্কারভাবে কথা বলুন বা আবার চেষ্টা করুন।",
    ar: "فشل التحليل الطبي. يرجى التحدث بوضوح وإعادة المحاولة.",
    te: "ఆరోగ్య విశ్レーషణ విఫలమైంది. దయచేసి స్పష్టంగా చెప్పండి లేదా మళ్ళీ ప్రయత్నించండి.",
    vi: "Phân tích y tế thất bại. Vui lòng nói thật rõ và thử lại.",
    tr: "Klinik değerlendirme başarısız oldu. Lütfen açık konuşup yeniden deneyin.",
    ur: "طبی معائنہ مکمل نہیں ہوسکا। براہ کرم واضح الفاظ میں دوبارہ بولیں۔",
    mr: "तपासणी अपयशी झाली. कृपया स्पष्ट बोला किंवा पुन्हा प्रयत्न करा.",
    ta: "மதிப்பீடு தோல்வியடைந்தது. தெளிவாகப் பேசவும் அல்லது மீண்டும் முயற்சிக்கவும்.",
    ha: "Gwajin bai yi nasara ba. Yi magana a sarari ko ka bayyana karin bayanai."
  };

  // Initialize selected language on boot
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("chw_app_language_v3");
      if (savedLang && LANGUAGES[savedLang]) {
        setLanguage(savedLang);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const speakText = (text: string, lang: string) => {
    if (!window.speechSynthesis) return;
    
    // Shut down ongoing utterances to avoid audio mashups
    window.speechSynthesis.cancel();

    // Clean up markdown markers and replace colons/semicolons with commas for short physical breath pauses
    const cleanedText = text
      .replace(/\*\*/g, "")  // Remove bold asterisks
      .replace(/\*/g, "")    // Remove italic asterisks
      .replace(/#/g, "")     // Remove markdown headers
      .replace(/-\s+/g, ", ") // Replace list bullets with seamless commas
      .replace(/:\s*/g, ", ") // Replace colons with premium breathing points
      .replace(/;\s*/g, ", "); // Replace semicolons with breathing points

    // Segment text by natural sentence boundaries to prevent robotic run-on flow, splitting only on sentence endings followed by spaces or newlines
    const sentences = cleanedText
      .split(/(?:[.!?]+(?=\s|$))|\n+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (sentences.length === 0) return;

    // Map exact country Speech Engine lang codes
    let searchLang = "en-US";
    if (lang === "hi") searchLang = "hi-IN";
    else if (lang === "sw") searchLang = "sw-KE";
    else if (lang === "es") searchLang = "es-ES";
    else if (lang === "fr") searchLang = "fr-FR";
    else if (lang === "pt") searchLang = "pt-PT";
    else if (lang === "bn") searchLang = "bn-BD";
    else if (lang === "ar") searchLang = "ar-AE";
    else if (lang === "te") searchLang = "te-IN";
    else if (lang === "vi") searchLang = "vi-VN";
    else if (lang === "tr") searchLang = "tr-TR";
    else if (lang === "ur") searchLang = "ur-PK";
    else if (lang === "mr") searchLang = "mr-IN";
    else if (lang === "ta") searchLang = "ta-IN";
    else if (lang === "ha") searchLang = "ha-NG";

    // Scan for smooth/female synthesizers
    const voices = window.speechSynthesis.getVoices();
    const cleanSearchLang = searchLang.toLowerCase().split("-")[0];
    const countrySpecific = searchLang.toLowerCase();

    // Look for matching language voices
    let langVoices = voices.filter(v => {
      const vLang = v.lang.toLowerCase().replace('_', '-');
      return vLang === countrySpecific || vLang.startsWith(cleanSearchLang);
    });

    if (langVoices.length === 0) {
      langVoices = voices; // fallback to general pool if no locale match
    }

    // List of standard reassuring, clear, warm female voice names across Windows, Apple, Android, and Google Speech platforms
    const femaleHints = [
      "female", "samantha", "zira", "hazel", "susan", "victoria", "karen", "fiona", "veena", "tessa", "moira", 
      "kalpana", "heera", "ekta", "kavita", "priya", "sabina", "paulina", "helena", "monica", "soledad", "marisol",
      "hortense", "julie", "celine", "marie", "virginie", "heloisa", "luciana", "joana", "zeina", "yasmin", "amira",
      "salma", "leila", "ruma", "narmada", "lan", "linh", "mai", "quynh", "uzma", "naheed", "sulabha", "ananya",
      "vani", "kavitha", "filiz", "yelda"
    ];

    // Filter premium/natural/neural high-quality modern browsers voices first
    const premiumVoices = langVoices.filter(v => {
      const name = v.name.toLowerCase();
      return name.includes("natural") || name.includes("premium") || name.includes("neural") || name.includes("online") || name.includes("finespeech");
    });

    let selectedVoice = null;

    // Priority 1: Match female indicators/names in the premium voice collection
    if (premiumVoices.length > 0) {
      selectedVoice = premiumVoices.find(v => {
        const name = v.name.toLowerCase();
        return femaleHints.some(hint => name.includes(hint));
      });
      if (!selectedVoice) {
        selectedVoice = premiumVoices[0]; // fallback to any premium voice
      }
    }

    // Priority 2: Fallback to general female indicators/names
    if (!selectedVoice) {
      selectedVoice = langVoices.find(v => {
        const name = v.name.toLowerCase();
        return femaleHints.some(hint => name.includes(hint));
      });
    }

    // Priority 3: Fallback to google/android warm voice models
    if (!selectedVoice) {
      selectedVoice = langVoices.find(v => {
        const name = v.name.toLowerCase();
        return name.includes("google") && (name.includes("female") || name.includes("voice 2") || name.includes("voice 1"));
      });
    }

    // Priority 4: Fallback to high quality Google generic synthesizer voices
    if (!selectedVoice) {
      selectedVoice = langVoices.find(v => v.name.toLowerCase().includes("google"));
    }

    // Priority 5: Fallback to Microsoft clean voices
    if (!selectedVoice) {
      selectedVoice = langVoices.find(v => v.name.toLowerCase().includes("microsoft"));
    }

    // Priority 6: Fallback to first matching voice
    if (!selectedVoice && langVoices.length > 0) {
      selectedVoice = langVoices[0];
    }

    // Enqueue each sentence with micro-pauses for an incredibly warm, unhurried, human reading experience
    sentences.forEach((sentence) => {
      const utterance = new SpeechSynthesisUtterance(sentence + ".");
      utterance.lang = searchLang;
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      // Comforting conversational pitch (0.95 provides extremely warm, soft, and soothing maternal tones)
      utterance.pitch = 0.95;
      
      // Patient conversational speed (0.55 allows the voice to sound extremely slow, warm, unhurried, supportive, and accessible)
      utterance.rate = 0.55;
      utterance.volume = 1.0;
      
      window.speechSynthesis.speak(utterance);
    });
  };

  // Automated welcome guide speaks to illiterate patients when intake screen is active
  useEffect(() => {
    if (isAnalyzing || analysisResult || analysisError) return;

    const welcomeText = GET_AUDIO_INSTRUCTION_GUIDE(language);
    setActiveAudioText(welcomeText);
    
    const playIntroVoice = () => {
      speakText(welcomeText, language);
    };
    const speechSynchronizerTimer = setTimeout(playIntroVoice, 1200);
    return () => clearTimeout(speechSynchronizerTimer);
  }, [language, isAnalyzing, analysisResult, analysisError]);

  // Automated loading screen readout
  useEffect(() => {
    if (isAnalyzing) {
      const waitText = loadingTexts[language] || loadingTexts.en;
      setActiveAudioText(waitText);
      speakText(waitText, language);
    }
  }, [isAnalyzing, language]);

  // Automated results analysis referral summary readout
  useEffect(() => {
    if (analysisResult) {
      const summaryText = GET_SPOKEN_SUMMARY_SCRIPT(analysisResult, language);
      setActiveAudioText(summaryText);
      speakText(summaryText, language);
    }
  }, [analysisResult, language]);

  // Automated error diagnostic warning readout
  useEffect(() => {
    if (analysisError) {
      const errText = `${errorTexts[language] || errorTexts.en} Error details: ${analysisError}`;
      setActiveAudioText(errText);
      speakText(errText, language);
    }
  }, [analysisError, language]);

  const handleLanguageChange = (langKey: string) => {
    setLanguage(langKey);
    try {
      localStorage.setItem("chw_app_language_v3", langKey);
    } catch (e) {
      console.error(e);
    }

    const confirmVoices: Record<string, string> = {
      en: "English workspace details are set.",
      hi: "हिंदी आवाज सुचारू रूप से शुरू है।",
      sw: "Sauti iko tayari sasa.",
      es: "Soporte de voz en español activado.",
      fr: "La langue française est configurée.",
      pt: "Suporte em português ativado.",
      bn: "বাংলা কণ্ঠস্বর শুরু किया गया है।",
      ar: "تم تنشيط الدعم الصوتي للغة العربية.",
      te: "తెలుగు గొంతు నమోదు చేయబడింది.",
      vi: "Tiếng Việt thông minh đã sẵn sàng.",
      tr: "Türkçe sesli destek aktifleştirildi.",
      ur: "اردو آواز کی سہولت فعال ہو چکی ہے۔",
      mr: "मराठी ऑडिओ सहाय्य सुरू झाले आहे।",
      ta: "தமிழ் குரல் உதவி செயல்பாட்டிற்கு வந்தது.",
      ha: "An riga an saita muryar Hausa lafiya."
    };
    const speechMsg = confirmVoices[langKey] || "Language adjusted";
    setActiveAudioText(speechMsg);
    speakText(speechMsg, langKey);
  };

  const handleReplayActiveAudio = () => {
    if (activeAudioText) {
      speakText(activeAudioText, language);
    }
  };

  const handleSetupComplete = (countryCode: string, langKey: string) => {
    setCountry(countryCode);
    setLanguage(langKey);
    setShowSetupWizard(false);
    try {
      localStorage.setItem("chw_app_country_v3", countryCode);
      localStorage.setItem("chw_app_language_v3", langKey);
    } catch (e) {
      console.error(e);
    }

    const confirmVoices: Record<string, string> = {
      en: "Workspace loaded. Tap to describe patient symptoms.",
      hi: "स्वास्थ्य कार्यक्षेत्र शुरू हो गया है। लक्षण रिकॉर्ड करने के लिए दबाएं।",
      sw: "Kazi imeanza sasa. Gonga ili kueleza magonjwa.",
      es: "Área de consulta lista. Toque para describir síntomas.",
      fr: "Clinique active. Touchez le micro pour commencer.",
      pt: "Trabalho ativo. Toque no micro para prosseguir.",
      bn: "মাতৃত্বকালীন পরামর্শ সেবা প্রস্তুত। রোগীর লক্ষণ বলতে ট্যাপ করুন।",
      ar: "تم تحميل مساحة العمل. اضغطي للبدء بفرز الأعراض.",
      te: "ఆరోగ్య సలహా విభাগం సిద్ధంగా ఉంది. వివరాలు నమోదు చేయండి.",
      vi: "Bắt đầu tầm soát lâm sàng. Nhấn để mô tả triệu chứng.",
      tr: "Klinik alan hazırlandı. Şikayetleri girmek için mikrofona basın.",
      ur: "طبی معائنہ गाह तैयार है। मरीज का रिकॉर्ड दर्ज करें।",
      mr: "रुग्ण तपासणी केंद्र तयार आहे. लक्षणे नोंदवा.",
      ta: "தமிழ் குரல் உதவி செயல்பாட்டிற்கு வந்தது.",
      ha: "Zabuka ya kammala. Latsa don bayyana alamomin rashin lafiya."
    };
    const speechMsg = confirmVoices[langKey] || "Clinical setup completed.";
    setActiveAudioText(speechMsg);
    speakText(speechMsg, langKey);
  };

  // Perform Gemini AI classification request
  const handleAnalyzeSymptoms = async (overrideSymptoms?: string) => {
    const inputSymptoms = typeof overrideSymptoms === "string" ? overrideSymptoms : symptoms;
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze-symptoms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          symptoms: inputSymptoms.trim(),
          image: attachedImage,
          language: language
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.error || `Server responded with status ${response.status}`);
      }

      const payload: SymptomAnalysisResult = await response.json();
      setAnalysisResult(payload);

    } catch (err: any) {
      console.error(err);
      setAnalysisError(err.message || "Failed to analyze symptoms. Please double check network status or try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRefineAssessment = (refinementText: string) => {
    const refinedDetail = `${symptoms.trim()}\n[Follow-up details: ${refinementText.trim()}]`;
    setSymptoms(refinedDetail);
    handleAnalyzeSymptoms(refinedDetail);
  };

  const resetAssessment = () => {
    setSymptoms("");
    setAttachedImage(null);
    setAnalysisResult(null);
    setAnalysisError(null);
  };

  // Friendly error troubleshooting without erasing patient data
  const retryAssessment = () => {
    setAnalysisError(null);
    setAnalysisResult(null);
  };

  const headerTitleMap: Record<string, string> = {
    en: "Maternal Welfare Triage",
    hi: "गर्भवती माता जोख़ิม सहायता",
    sw: "Msaidizi wa Afya ya Mama",
    es: "Vigilancia de Embarazo",
    fr: "Tri de Maternité",
    pt: "Apoio de Vigilância Materna",
    bn: "মা ও গর্ভবতী পরামর্শ সহায়তা",
    ar: "فرز صحة الأمهات الحوامل",
    te: "గర్భిణీ ఆరోగ్య విశ్లేషణ",
    vi: "Triage Thai Sản Lưu Động",
    tr: "Gebelik Sağlık Yardımı",
    ur: "زچگی صحت اور ہنگامی معاونت",
    mr: "माता आणि बाल आरोग्य मार्गदर्शन",
    ta: "தாய்மார்கள் ஆரோக்கிய விழிப்புணர்வு",
    ha: "Manhajar Taimakon Juna Biyu"
  };

  return (
    <>
      {showSplash && (
        <div 
          className={`fixed inset-0 bg-white z-50 flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out select-none ${
            splashFade ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          id="app-opening-splash"
        >
          <div className="relative flex flex-col items-center justify-center">
            
            {/* Elegant Periwinkle Globe frame with travel entry & exit zoom effects */}
            <div className={`relative w-72 h-72 flex items-center justify-center transition-all duration-[900ms] ease-in-out ${
              splashZoom ? "splash-exit-zoom" : "animate-globe-entry"
            }`}>
              <svg 
                className="absolute text-brand-amethyst/35 w-full h-full animate-globe-pulse" 
                viewBox="0 0 100 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.8"
              >
                {/* Outer boundary */}
                <circle cx="50" cy="50" r="45" fill="rgba(125, 143, 250, 0.08)" />
                {/* Grid Lines */}
                <path d="M50 5 A45 45 0 0 0 50 95" />
                <path d="M50 5 A22 45 0 0 0 50 95" />
                <path d="M50 5 A45 45 0 0 1 50 95" />
                <path d="M50 5 A22 45 0 0 1 50 95" />
                <line x1="5" y1="50" x2="95" y2="50" />
                <line x1="12" y1="27" x2="88" y2="27" />
                <line x1="12" y1="73" x2="88" y2="73" />
              </svg>

              {/* Precise central mounting of the official original OBalertLogo component */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <OBalertLogo size="splash" />
              </div>

            </div>

          </div>
        </div>
      )}

      {showSetupWizard && (
        <SetupWizard
          onComplete={handleSetupComplete}
          speakText={speakText}
        />
      )}

      <div id="maternal-app-root" className="min-h-screen bg-brand-petal font-sans text-slate-800 flex flex-col justify-between selection:bg-brand-mauve/40">
      
      {/* Editorial Header using classy serif elements and customized initial circles */}
      <header className="bg-white border-b border-brand-mauve px-5 py-6 flex flex-col items-center justify-center gap-4 shrink-0 shadow-xs" id="maternal-lang-header">
        
        <OBalertLogo size="header" />
        
        <div className="text-center -mt-1 select-none">
          <span className="text-xs font-light uppercase tracking-[0.16em] text-brand-dusty leading-normal block">
            {headerTitleMap[language] || headerTitleMap.en}
          </span>
        </div>

        {/* Layout with matching Region and Language badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-lg w-full px-2" id="header-config-badge-group">
          {/* Dynamic region helper banner indicating active country & choice to change */}
          <div className="flex items-center gap-2 text-[10px] text-brand-dusty font-mono tracking-wider select-none bg-brand-petal px-3.5 py-1.5 rounded-full border border-brand-mauve/65 shadow-2xs w-full sm:w-auto justify-between sm:justify-start">
            <span className="shrink-0">REGION:</span>
            <span className="font-bold text-brand-plum uppercase truncate max-w-[150px] sm:max-w-none">
              {COUNTRIES.find(c => c.code === country)?.flag} {COUNTRIES.find(c => c.code === country)?.name}
            </span>
            <button
              onClick={() => setShowSetupWizard(true)}
              id="relaunch-wizard-header-btn"
              className="ml-2 shrink-0 px-2.5 py-1 rounded-md bg-white border border-brand-mauve text-brand-amethyst hover:text-brand-plum font-sans cursor-pointer text-[9px] font-bold shadow-3xs active:scale-95 transition-all text-center leading-none"
              type="button"
            >
              Change Region
            </button>
          </div>

          {/* Dynamic language helper banner indicating active language & choice to change */}
          <div className="flex items-center gap-2 text-[10px] text-brand-dusty font-mono tracking-wider select-none bg-brand-petal px-3.5 py-1.5 rounded-full border border-brand-mauve/65 shadow-2xs w-full sm:w-auto justify-between sm:justify-start">
            <span className="shrink-0">LANGUAGE:</span>
            <span className="font-bold text-brand-plum uppercase truncate max-w-[150px] sm:max-w-none">
              {LANGUAGES[language]?.flag} {LANGUAGES[language]?.label}
            </span>
            <button
              onClick={() => setShowLanguagePicker(!showLanguagePicker)}
              id="relaunch-lang-header-btn"
              className="ml-2 shrink-0 px-2.5 py-1 rounded-md bg-white border border-brand-mauve text-brand-amethyst hover:text-brand-plum font-sans cursor-pointer text-[9px] font-bold shadow-3xs active:scale-95 transition-all text-center leading-none"
              type="button"
            >
              {showLanguagePicker ? "Hide Picker" : "Change Language"}
            </button>
          </div>
        </div>

        {/* Beautiful slide-down language visual picker drop panel */}
        {showLanguagePicker && (
          <div className="w-full max-w-md bg-brand-petal/35 border border-brand-mauve/70 rounded-2xl p-4.5 mt-2 animate-fade-in flex flex-col gap-3.5" id="language-visual-picker-container">
            {/* Recommendations Section */}
            {(() => {
              const activeCountryData = COUNTRIES.find(c => c.code === country);
              const suggestedKeys = activeCountryData?.supportedLanguages || [];
              const otherKeys = Object.keys(LANGUAGES).filter(k => !suggestedKeys.includes(k));

              return (
                <>
                  {suggestedKeys.length > 0 && (
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-brand-dusty mb-2 block text-center sm:text-left">
                        Suggested for {activeCountryData?.name}:
                      </span>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                        {suggestedKeys.map((key) => {
                          const value = LANGUAGES[key];
                          if (!value) return null;
                          const isActive = language === key;
                          return (
                            <button
                              key={key}
                              id={`lang-picker-btn-${key}`}
                              onClick={() => {
                                handleLanguageChange(key);
                                setShowLanguagePicker(false); // Seamlessly dismiss on key select
                              }}
                              className={`py-2 px-3.5 rounded-full border transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 select-none min-h-[36px] ${
                                isActive
                                  ? "bg-brand-coral text-white border-brand-coral font-bold text-[11px] shadow-xs scale-102"
                                  : "bg-white text-brand-plum border-brand-mauve hover:bg-brand-petal font-medium text-[10.5px]"
                              }`}
                              type="button"
                            >
                              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8.5px] font-bold shrink-0 ${isActive ? 'bg-white text-brand-coral' : value.badgeColor}`}>
                                {value.initial}
                              </span>
                              <span className="text-sm leading-none shrink-0" role="img" aria-label={value.label}>
                                {value.flag}
                              </span>
                              <span className="tracking-wide">{value.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {otherKeys.length > 0 && (
                    <div className="border-t border-brand-mauve/40 pt-3">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-brand-dusty mb-2 block text-center sm:text-left">
                        All Other Languages:
                      </span>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                        {otherKeys.map((key) => {
                          const value = LANGUAGES[key];
                          if (!value) return null;
                          const isActive = language === key;
                          return (
                            <button
                              key={key}
                              id={`lang-picker-btn-${key}`}
                              onClick={() => {
                                handleLanguageChange(key);
                                setShowLanguagePicker(false); // Seamlessly dismiss on key select
                              }}
                              className={`py-1.5 px-3 rounded-full border transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 select-none min-h-[32px] ${
                                isActive
                                  ? "bg-brand-coral text-white border-brand-coral font-bold text-[10.5px] shadow-xs"
                                  : "bg-white text-brand-plum border-brand-mauve/80 hover:bg-brand-petal/50 font-normal text-[10px]"
                              }`}
                              type="button"
                            >
                              <span className="text-xs leading-none shrink-0" role="img" aria-label={value.label}>
                                {value.flag}
                              </span>
                              <span className="tracking-wide">{value.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
      </header>

      {/* Main clinical workspace container */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-8 flex flex-col justify-center">
        
        <div className="relative bg-white rounded-3xl shadow-sm border-2 border-brand-mauve flex flex-col overflow-hidden py-5">
          {/* Global Speaker Icon to replay current active audio on any screen */}
          {activeAudioText && (
            <button
              id="global-speech-replay-button"
              type="button"
              onClick={handleReplayActiveAudio}
              title="Replay Audio"
              className="absolute top-4 right-4 z-10 w-11 h-11 bg-brand-petal hover:bg-brand-mauve/45 border border-brand-mauve text-brand-amethyst hover:text-brand-plum rounded-full flex items-center justify-center cursor-pointer shadow-xs active:scale-90 transition-all group animate-fade-in"
            >
              <Volume2 className="w-5 h-5 shrink-0 animate-ping absolute opacity-30 group-hover:scale-110 duration-1000" />
              <Volume2 className="w-5 h-5 shrink-0 relative text-brand-amethyst group-hover:text-brand-plum" />
            </button>
          )}
          
          {isAnalyzing ? (
            <TriageLoadingScreen language={language} />
          ) : !analysisResult && !analysisError ? (
            <SymptomInput
              symptoms={symptoms}
              setSymptoms={setSymptoms}
              isAnalyzing={isAnalyzing}
              onAnalyze={handleAnalyzeSymptoms}
              language={language}
              attachedImage={attachedImage}
              setAttachedImage={setAttachedImage}
              speakText={speakText}
            />
          ) : (
            <AnalysisResult
              result={analysisResult}
              error={analysisError}
              onReset={resetAssessment}
              onRetry={retryAssessment}
              onRefine={handleRefineAssessment}
              language={language}
              speakText={speakText}
            />
          )}

        </div>

      </main>

      {/* Minimal Footer */}
      <footer className="w-full shrink-0 flex flex-col items-center gap-3.5 py-6 bg-white border-t border-brand-mauve/45 text-center px-5 font-sans" id="maternal-app-footer">
        
        <div className="max-w-md text-[10px] text-brand-coral font-bold leading-relaxed bg-[#FFF8F8] rounded-xl px-4 py-2.5 border border-brand-coral/30" id="footer-warning-holder">
          Decision-support prototype — not a diagnosis and not for real clinical use.
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[9px] text-brand-dusty font-light uppercase tracking-widest">
          <svg className="w-3.5 h-3.5 text-brand-amethyst shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span className="tracking-widest">Maternal Triage Registry</span>
        </div>

      </footer>

    </div>
    </>
  );
}
