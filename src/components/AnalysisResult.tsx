import React, { useState, useEffect } from "react";
import { ShieldAlert, CheckCircle, Info, Volume2, ArrowLeft, RotateCcw, AlertTriangle, Mic, MicOff, Send, Heart, Sun, ArrowLeftCircle, Eye, Truck, AlertCircle } from "lucide-react";
import { SymptomAnalysisResult } from "../types";
import { TRANSLATIONS, GET_AUDIO_RECOMMENDATION_GUIDE, GET_SPOKEN_SUMMARY_SCRIPT, whileYouWaitLabels, whileYouWaitSteps } from "../translations";
import { AnyTextPlayable } from "./AnyTextPlayable";

interface AnalysisResultProps {
  result: SymptomAnalysisResult | null;
  error: string | null;
  onReset: () => void;
  onRetry: () => void; // Preserves symptoms and photo for user editing
  onRefine: (refinementText: string) => void; // Interactive clarifying question submitting
  language: string;
  speakText: (text: string, lang: string) => void;
}

const obsoleteTestObject = {
  dummy: "En kısa sürede bir sağlık kuruluşuna ulaşın ve yolda hastayı izlemeye devam edin.",
  ur: {
    title: "انتظار کے دوران",
    subtitle: "مریضہ کی منتقli کے انتظار کے دوران آسان اور محفوظ اقدامات",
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

const obsoleteLocalWhileYouWaitSteps = [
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
    textbn: "তাঁকে শান্ত ও উষ্ণ রাখুন।",
    textar: "الحفاظ عليها هادئة ودافئة.",
    textte: "ఆమెను ప్రశాంతంగా మరియు వెచ్చగా ఉంచండి.",
    textvi: "Giữ sản phụ bình tĩnh và ấm áp.",
    texttr: "Onu sakin ve sıcak tutun.",
    textur: "انہیں परسکون اور گرم رکھیں۔",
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
    textte: "ఆమెను ఎడమ చేతి వైపు పడుకోబెట్టడానికి సహాయం చేయండి.",
    textvi: "Giúp sản phụ nằm nghiêng bên trái.",
    texttr: "Sol tarafına yatmasına yardımcı olun.",
    textur: "انہیں بائیں کروٹ لیٹنے में मदद करें।",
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
    textur: "ان کی سانس لینے اور خون بہنے की निगरानी करते रहیں۔",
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
    textte: "పరిస్థితి మరింత క్షీణిస్తే మళ్لى తనిkhీ చేయండి.",
    textvi: "Kiểm tra lại ngay lập tức nếu tình trạng xấu đi.",
    texttr: "Hastanın durumu kötüleşirse tekrar kontrol edin.",
    textur: "اگر حالت بگڑتی ہے تو دوبارہ چیک کریں۔",
    textmr: "परिस्थिती बिघडल्यास पुन्हा तपासा.",
    textta: "நிலைமை மோசமடைந்தால் மீண்டும் சரிபார்க்கவும்.",
    textha: "Sake dubawa idan wani abu ya sake lalacewa."
  }
];

// Custom-pulsing cool-toned vector alert graphics to replace normal emonji images
const UrgentBadgeSVG = () => (
  <div className="relative flex items-center justify-center w-28 h-28 mx-auto mb-5 select-none">
    <span className="absolute inline-flex h-full w-full rounded-full bg-brand-coral/15 animate-ping duration-1000" />
    <div className="relative w-24 h-24 rounded-full bg-brand-coral flex items-center justify-center shadow-md border-3 border-white/40">
      <svg className="w-11 h-11 text-white animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
  </div>
);

const MonitorBadgeSVG = () => (
  <div className="relative flex items-center justify-center w-28 h-28 mx-auto mb-5 select-none">
    <span className="absolute inline-flex h-full w-full rounded-full bg-brand-amber/15 animate-pulse" />
    <div className="relative w-24 h-24 rounded-full bg-brand-amber flex items-center justify-center shadow-md border-3 border-white/40">
      <svg className="w-11 h-11 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
  </div>
);

const RoutineBadgeSVG = () => (
  <div className="relative flex items-center justify-center w-28 h-28 mx-auto mb-5 select-none">
    <span className="absolute inline-flex h-full w-full rounded-full bg-brand-emerald/15 animate-pulse" />
    <div className="relative w-24 h-24 rounded-full bg-brand-emerald flex items-center justify-center shadow-md border-3 border-white/40">
      <svg className="w-11 h-11 text-white animate-pulse animate-duration-3000" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </div>
  </div>
);

export function AnalysisResult({
  result,
  error,
  onReset,
  onRetry,
  onRefine,
  language,
  speakText
}: AnalysisResultProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [clarifyAnswer, setClarifyAnswer] = useState("");
  const [isListeningClarify, setIsListeningClarify] = useState(false);
  const [clarifyMicMessage, setClarifyMicMessage] = useState<string | null>(null);

  const triggerAdviceSpeech = () => {
    if (result) {
      const audioText = GET_SPOKEN_SUMMARY_SCRIPT(result, language);
      speakText(audioText, language);
    }
  };

  const startClarifyListening = () => {
    setClarifyMicMessage(null);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setClarifyMicMessage("Voice typing is not supported here. Please type below.");
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        stream.getTracks().forEach(track => track.stop());

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        if (language === "hi") recognition.lang = "hi-IN";
        else if (language === "sw") recognition.lang = "sw-KE";
        else if (language === "es") recognition.lang = "es-ES";
        else if (language === "fr") recognition.lang = "fr-FR";
        else if (language === "pt") recognition.lang = "pt-PT";
        else if (language === "bn") recognition.lang = "bn-BD";
        else if (language === "ar") recognition.lang = "ar-AE";
        else if (language === "te") recognition.lang = "te-IN";
        else if (language === "vi") recognition.lang = "vi-VN";
        else if (language === "tr") recognition.lang = "tr-TR";
        else recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsListeningClarify(true);
          setClarifyMicMessage(
            language === "hi" ? "आवाज सुन रहे हैं... कृपया बोलें।" : 
            language === "sw" ? "Nasikiliza sasa... Ongea tafadhali." :
            "Listening carefully..."
          );
        };

        recognition.onerror = () => {
          setIsListeningClarify(false);
          setClarifyMicMessage(
            language === "hi" ? "आवाज नहीं मिली। खुद टाइप करें।" : 
            "Speech recognition failed. Please type down below."
          );
        };

        recognition.onend = () => {
          setIsListeningClarify(false);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setClarifyAnswer((prev) => {
              const trimmed = prev.trim();
              return trimmed ? `${trimmed} ${transcript}` : transcript;
            });
            setClarifyMicMessage(
              language === "hi" ? "आवाज लोड हो गई!" : 
              "Captured successfully! Edit below."
            );
          }
        };

        recognition.start();
      })
      .catch(() => {
        setIsListeningClarify(false);
        setClarifyMicMessage("Microphone permission blocked.");
      });
  };

  const stopClarifyListening = () => {
    setIsListeningClarify(false);
  };

  const handleClarifySubmit = () => {
    if (!clarifyAnswer.trim()) return;
    onRefine(clarifyAnswer.trim());
    setClarifyAnswer("");
    setClarifyMicMessage(null);
  };

  if (error) {
    return (
      <div id="evaluation-error-container" className="px-5 py-3 text-center animate-fade-in">
        <div className="bg-[#FFF8F8] border-2 border-[#EAD0D0] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
          <div className="relative flex items-center justify-center w-20 h-20 mx-auto bg-brand-coral/10 rounded-full">
            <AlertTriangle className="w-10 h-10 text-brand-coral animate-bounce" />
          </div>
          
          <h3 className="text-sm font-black text-brand-plum uppercase tracking-widest">
            {t.errorTitle}
          </h3>
          
          {/* Detailed, helpful diagnostic assistance */}
          <div className="text-xs text-brand-coral/90 font-bold max-h-24 overflow-y-auto italic bg-white p-3 rounded-xl border border-red-100">
            "{error}"
          </div>

          <div className="text-[11px] text-[#867086] font-semibold leading-relaxed px-1">
            {language === 'hi' ? 'आपकी फोटो या शंका सुरक्षित है। कृपया फिर से जांच शुरू करने के लिए नीचे दबाएँ।' : 
             'Your typed/recorded symptoms and attached photo items have been preserved. You can edit them and retry immediately.'}
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-2">
            <button
              id="error-reset-button"
              onClick={onRetry}
              className="flex-1 py-3.5 px-6 bg-brand-plum hover:bg-[#3D2542] text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-colors cursor-pointer select-none min-h-[48px] flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-white" />
              <span>Retry checkup</span>
            </button>
            
            <button
              onClick={onReset}
              className="flex-1 py-3.5 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-2xl text-xs font-black uppercase tracking-widest transition-colors cursor-pointer select-none min-h-[48px]"
            >
              Start Clean
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const { recommendation, explanation } = result;

  // Map recommendations, colors, and graphics gracefully
  let cardTheme = {
    colorClass: "bg-[#FFF6F7] border-brand-coral/45 text-slate-800",
    headerTextColor: "text-brand-coral",
    pulseColor: "brand-coral",
    audioGuideBg: "bg-brand-coral hover:bg-[#B04C5F] text-white",
    cardStatusText: t.urgentAlert,
    badgeComponent: <UrgentBadgeSVG />,
    instructionPrompt: ""
  };

  if (recommendation === "Refer urgently") {
    cardTheme = {
      colorClass: "bg-[#FFF6F7] border-brand-coral/45 text-slate-800",
      headerTextColor: "text-brand-coral",
      pulseColor: "brand-coral",
      audioGuideBg: "bg-brand-coral hover:bg-[#B04C5F] text-white",
      cardStatusText: t.urgentAlert,
      badgeComponent: <UrgentBadgeSVG />,
    instructionPrompt: language === "hi" ? "अस्पताल तुरंत रेफर करें!" : 
                       language === "sw" ? "Nenda Hospitali Haraka!" : 
                       language === "es" ? "¡Ir al Hospital de Inmediato!" : 
                       language === "fr" ? "Évacuation urgence hôpital !" :
                       language === "pt" ? "Encaminhar Hospital JÁ !" :
                       language === "bn" ? "জরুরী হাসপাতাল স্থানান্তর করুন!" :
                       language === "ar" ? "أسرع بالذهاب للمستشفى!" :
                       language === "te" ? "వెంటనే ఆసుపత్రికి వెళ్ళండి!" :
                       language === "vi" ? "Đến Bệnh Viện Ngay Lập Tức!" :
                       language === "tr" ? "Hemen Hastaneye Gidin!" :
                       language === "ur" ? "فوری ہسپتال لے جائیں!" :
                       language === "mr" ? "तात्काळ रुग्णालयात जा!" :
                       language === "ta" ? "உடனடியாக மருத்துவமனைக்குச் செல்லுங்கள்!" :
                       language === "ha" ? "Tafi Asibiti Gaggawa!" :
                       "Refer Urgently to Hospital!"
    };
  } else if (recommendation === "Monitor closely") {
    cardTheme = {
      colorClass: "bg-[#FFFDF4] border-brand-amber/45 text-slate-800",
      headerTextColor: "text-[#785E22]",
      pulseColor: "brand-amber",
      audioGuideBg: "bg-brand-amber hover:bg-[#8F6C23] text-white",
      cardStatusText: t.monitorAlert,
      badgeComponent: <MonitorBadgeSVG />,
      instructionPrompt: language === "hi" ? "डॉक्टर से तुरंत मिलें!" : 
                         language === "sw" ? "Tembelea Kliniki Haraka!" : 
                         language === "es" ? "¡Consulte al Médico Pronto!" : 
                         language === "fr" ? "Visitez la clinique bientôt !" :
                         language === "pt" ? "Consulte um Médico Logo !" :
                         language === "bn" ? "ডাক্তারকে দেখan!" :
                         language === "ar" ? "استشر الطبيب للضرورة!" :
                         language === "te" ? "వైద్యుడిని సంప్రదించండి!" :
                         language === "vi" ? "Nên Đi Khám Sớm!" :
                         language === "tr" ? "En Yakın Zamanda Doktora Gidin!" :
                         language === "ur" ? "قरीबी डॉक्टर को दिखाएं!" :
                         language === "mr" ? "डॉक्टरांचा सल्ला घ्या!" :
                         language === "ta" ? "மருத்துவரை அணுகவும்!" :
                         language === "ha" ? "Duba Likita Kusa!" :
                         "Visit Clinic / Consult Doctor!"
    };
  } else {
    cardTheme = {
      colorClass: "bg-[#FAFFF9] border-[#D1E6CE] text-slate-800",
      headerTextColor: "text-[#3D7A41]",
      pulseColor: "brand-emerald",
      audioGuideBg: "bg-[#4CAF50] hover:bg-[#388E3C] text-white",
      cardStatusText: t.routineAlert,
      badgeComponent: <RoutineBadgeSVG />,
      instructionPrompt: language === "hi" ? "गर्भावस्था सामान्य व सुरक्षित है" : 
                         language === "sw" ? "Mimba Iko Salama Kabisa" : 
                         language === "es" ? "Embarazo Stable y Normal" : 
                         language === "fr" ? "Grossesse stable & normale !" :
                         language === "pt" ? "Gravidez Estável e Normal" :
                         language === "bn" ? "গর্ভকালীন অবস্থা স্বাভাবিক আছে" :
                         language === "ar" ? "الحمل طبيعي ومستقر" :
                         language === "te" ? "గర్భం క్షేమంగా ఉంది" :
                         language === "vi" ? "Thai Kỳ Khỏe Mạnh Bình Thường" :
                         language === "tr" ? "Gebelikte Durum Stabil" :
                         language === "ur" ? "حمل बिल्कुल कूर्माल है" :
                         language === "mr" ? "गर्भधारणा सामान्य व सुरक्षित आहे" :
                         language === "ta" ? "வழக்கமான மகப்பேறு ஆரோக்கியம்!" :
                         language === "ha" ? "Ciki yana nan kalau!" :
                         "Pregnancy Stable & Status Normal"
    };
  }

  const labels: Record<string, { clarifyTitle: string; answerPlaceholder: string; submitAnswer: string; dangerSigns: string; reason: string; action: string }> = {
    en: {
      clarifyTitle: "Clarifying Question (To refine risk level)",
      answerPlaceholder: "Speak or type your clarification answer...",
      submitAnswer: "Submit Details",
      dangerSigns: "Detected Danger Signs",
      reason: "Clinical Evaluation Reason",
      action: "Required Action"
    },
    hi: {
      clarifyTitle: "स्पष्टीकरण प्रश्न (जोखिम जांच सुधारें)",
      answerPlaceholder: "बोलें या अपनी बात यहाँ लिखें...",
      submitAnswer: "जानकारी सबमिट करें",
      dangerSigns: "पाए गए खतरे के लक्षण",
      reason: "मूल्यांकन का चिकित्सकीय कारण",
      action: "आवश्यक कार्रवाई"
    },
    sw: {
      clarifyTitle: "Swali la Utatuzi (Kupima hatari zaidi)",
      answerPlaceholder: "Sema au andika majibu hapa...",
      submitAnswer: "Tuma Maelezo",
      dangerSigns: "Dalili za Hatari Zilizogunduliwa",
      reason: "Sababu ya Tathmini",
      action: "Hatua ya Kuchukua"
    },
    es: {
      clarifyTitle: "Sugerencia Clínica (Mejorar triage)",
      answerPlaceholder: "Hable o escriba su aclaración aquí...",
      submitAnswer: "Enviar Aclaración",
      dangerSigns: "Símbolos de Peligro Detectados",
      reason: "Definición del Riesgo",
      action: "Acción Crítica Inmediata"
    },
    fr: {
      clarifyTitle: "Clarification requise (Évaluation)",
      answerPlaceholder: "Parlez ou tapez votre réponse...",
      submitAnswer: "Soumettre les détails",
      dangerSigns: "Signes de Danger Détectés",
      reason: "Raison Clinologique",
      action: "Action Requise"
    },
    pt: {
      clarifyTitle: "Pergunta de Esclarecimento (Apoio)",
      answerPlaceholder: "Fale ou digite sua resposta...",
      submitAnswer: "Enviar Resposta",
      dangerSigns: "Sinais de Alerta Identificados",
      reason: "Razão Clínica",
      action: "Ação Imediata"
    },
    bn: {
      clarifyTitle: "স্পষ্টিমূলক প্রশ্ন (সহায়তা)",
      answerPlaceholder: "মাইক টিপে বলুন বা উত্তর लिखून...",
      submitAnswer: "उत्तर जमा दिन",
      dangerSigns: "লক্ষিত বিপদের লক্ষণ",
      reason: "মূল্যায়নের কারণ",
      action: "পরবর্তী প্রস্তাবित काम"
    },
    ar: {
      clarifyTitle: "سؤال للتوضيح (لتجنب المخاطر)",
      answerPlaceholder: "تحدث أو اكتب إجابتك هنا بوضوح...",
      submitAnswer: "إرسال التوضيح والرد",
      dangerSigns: "علامات الخطر الملاحظة",
      reason: "سبب التقييم والصحة",
      action: "التصرف الصحي المطلوب"
    },
    te: {
      clarifyTitle: "సహాయక ప్రశ్న (నిర్ధారణ మెరుగుపరచడానికి)",
      answerPlaceholder: "మాట్లాడండి లేదా ఇక్కడ టైప్ చేయండి...",
      submitAnswer: "సమాధానం పంపండి",
      dangerSigns: "గుర్తించిన ప్రమాదపు గుర్తులు",
      reason: "వైద్య విశ్लेషణ కారణం",
      action: "తదుపరి కర్తవ్యం"
    },
    vi: {
      clarifyTitle: "Câu Hỏi Làm Rõ (Đánh giá chuẩn xác)",
      answerPlaceholder: "Nói hoặc nhập ý kiến bổ sung...",
      submitAnswer: "Gửi Thông Tin Chi Tiết",
      dangerSigns: "Dấu Hiệu Cảnh Báo Phát Hiện",
      reason: "Lý Do Sức Khỏe",
      action: "Kế Hoạch Tiếp Theo"
    },
    tr: {
      clarifyTitle: "Netleştirme Sorusu (Skor için)",
      answerPlaceholder: "Mikrofona dokunun veya buraya yazın...",
      submitAnswer: "Yanıtı Gönder",
      dangerSigns: "Tespit Edilen Tehlike Bulguları",
      reason: "Değerlendirme Nedeni",
      action: "Yapılması gerekenler"
    },
    ur: {
      clarifyTitle: "وضاحती سوال (حالت کے بہتر جائزے کے لئے)",
      answerPlaceholder: "مائیک دبا کر بولیں یا یہاں لکھیں...",
      submitAnswer: "جواب جمع کروائیں",
      dangerSigns: "خطرناک علامات جن کا پتا چلا",
      reason: "طبی جائزے کی وجہ",
      action: "ضروری اقدام خطرہ کم کرنے کے لئے"
    },
    mr: {
      clarifyTitle: "अतिरिक्त स्पष्टीकरण प्रश्न (जोखीम सुधारण्यासाठी)",
      answerPlaceholder: "माईक दाबा किंवा येथे लिहा...",
      submitAnswer: "उत्तर सबमिट करा",
      dangerSigns: "धोक्याची आढळलेली चिन्हे",
      reason: "मूल्यांकन कारण",
      action: "तात्काळ घ्यावयाची कृती"
    },
    ta: {
      clarifyTitle: "விளக்கக் கேள்வி (அபாயத்தை மறுஆய்வு செய்ய)",
      answerPlaceholder: "மைக் அழுத்தவும் அல்லது இங்கே எழுதவும்...",
      submitAnswer: "பதிலைச் சமர்ப்பிக்கவும்",
      dangerSigns: "கண்டறியப்பட்ட அபாய அறிகுறிகள்",
      reason: "மருத்துவ மதிப்பீட்டுக்கான காரணம்",
      action: "மேற்கொள்ள வேண்டிய நடவடிக்கை"
    },
    ha: {
      clarifyTitle: "Tambayoyin Karin Bayani (Domin gane Matsala)",
      answerPlaceholder: "Danna maiko ko ka rubuta amsar a nan...",
      submitAnswer: "Dora Karin Bayanin",
      dangerSigns: "Alamomin Hadari da aka Gano",
      reason: "Hujjojin Duba Lafiya",
      action: "Mataki na Gaba da za a Dauka"
    }
  };

  // Generate tailored emergency steps based on risk
  const getEmergencySteps = (rec: string, lang: string): { title: string; steps: string[] } => {
    if (rec === "Refer urgently") {
      return {
        title: lang === "hi" ? "Immediate Emergency Steps / त्वरित आपातकालीन कदम" : 
               lang === "sw" ? "Hatua za Dharura za Haraka" :
               "Immediate Emergency Steps (In Transit/Anticipation of Care)",
        steps: [
          lang === "hi" ? "मरीज को तुरंत बाईं करवट पर लेटाएं ताकि गर्भस्थ शिशु तक ऑक्सीजन व रक्त का प्रवाह सुचारू रूप से बना रहे।" : 
          lang === "sw" ? "Mweke mgonjwa alale upande wa kushoto ili kuboresha mtiririko wa damu kwa mtoto." :
          "Position the patient on her left side immediately to maintain and optimize crucial blood flow and oxygen to the baby.",
          
          lang === "hi" ? "रक्तस्राव होने पर मरीज के पैरों के नीचे तकिया लगाकर थोड़ा सा ऊपर उठाएं। योनि में कोई कपड़ा बिल्कुल न डालें।" : 
          lang === "sw" ? "Inua miguu yake juu kidogo kama anatokwa na damu. Usiweke pamba wala kitambaa ukeni." :
          "In case of active bleeding, raise her legs slightly. Absolutely do NOT insert any cloth, cotton, or materials into the vagina.",
          
          lang === "hi" ? "दौरे आने पर मरीज के मुंह में कुछ न डालें, हवादार स्थान पर करवट दिलाकर सुरक्षित लेटाएं।" : 
          lang === "sw" ? "Katika kifafa cha mimba, usiweke kitu chochote mdomoni, mlaze kwa ubavu salama na mpe hewa ya kutosha." :
          "In case of convulsions (fits), do not insert any object in her mouth. Lay her on her side in a safe, flat, clear space.",
          
          lang === "hi" ? "आपातकालीन वित्तीय बचत तथा इमरजेंसी वाहन का नंबर और आपातकालीन प्रसव व्यवस्था की योजना तैयार रखें।" : 
          lang === "sw" ? "Weka tayari akiba ya fedha na usafiri wa dharura iwapo rufaa itahitajika gafla." :
          "Formulate backup transit plans and secure family savings ahead of time to handle emergency referrals quickly if needed."
        ]
      };
    } else {
      return {
        title: lang === "hi" ? "Pregnancy Diet & Care / स्वस्थ गर्भावस्था हेतु आवश्यक सुझाव" : 
               lang === "sw" ? "Maelekezo na Ushauri wa Kawaida" :
               "Pregnancy Wellness Guidelines (To sustain healthy gestation)",
        steps: [
          lang === "hi" ? "खून की कमी से बचने के लिए रोजाना डॉक्टर द्वारा दी गई आयरन और फोलिक एसिड की गोलियां अवश्य खाएं।" : 
          lang === "sw" ? "Kula vidonge vya kuongeza damu (Iron na Folic Acid) kila siku bila kukosa." :
          "Consume iron-folic acid prenatal tablets daily to prevent anemia and avoid physical exhaustion.",
          
          lang === "hi" ? "कैल्शियम और प्रोटीन से भरपूर ताजा खाना खाएं और दिनभर में कम से कम ३ लीटर साफ और उबला हुआ पानी पिएं।" : 
          lang === "sw" ? "Kula mlo kamili wenye calcium na protini nyingi, na unywe maji safi mengi." :
          "Eat fresh calcium and protein-rich meals, and drink at least 3 liters of clean, safe water throughout the day.",
          
          lang === "hi" ? "मलेरिया और तेज बुखार से सुरक्षा के लिए हमेशा कीटनाशक उपचारित मच्छरदानी के भीतर ही रात्रि में सोएं।" : 
          lang === "sw" ? "Hakikisha mama analala chini ya chandarua ili kujilinda na malaria." :
          "Utilize insecticide-treated mosquito nets securely every night to prevent debilitating malaria infections.",
          
          lang === "hi" ? "नियमित प्रसव पूर्व जांच (ANC प्रसव जांच) कार्यक्रम का पूरा पालन करें और प्रसव केंद्र का चयन पहले ही कर लें।" : 
          lang === "sw" ? "Zingatia kliniki zote za ANC na ukamilishe mpango wa kujifungua kliniki." :
          "Complete all scheduled antenatal visits (ANC clinics) and finalize your safe clinic delivery roadmap with your midwife."
        ]
      };
    }
  };

  const currentLabels = labels[language] || labels.en;
  const emergencyData = getEmergencySteps(recommendation, language);

  return (
    <div id="maternal-visual-result-container" className="p-5 flex flex-col gap-5 text-center animate-fade-in font-sans">
      
      {/* Elegantly styled interactive results summary card */}
      <div 
        id="illiterate-interactive-card"
        onClick={triggerAdviceSpeech}
        className={`rounded-3xl border p-6 shadow-xs transition-all active:scale-98 cursor-pointer max-w-md mx-auto w-full ${cardTheme.colorClass}`}
      >
        {/* Customized Vector Badge replacing old raw emojis */}
        {cardTheme.badgeComponent}

        {/* Text descriptions using serif elements for classy feeling */}
        <h2 className={`text-2xl font-light uppercase tracking-wider leading-snug mb-3.5 font-serif ${cardTheme.headerTextColor}`}>
          {cardTheme.instructionPrompt}
        </h2>
        
        <p className="text-xs font-light tracking-[0.08em] uppercase text-slate-500 max-w-[95%] mx-auto leading-relaxed">
          {cardTheme.cardStatusText}
        </p>

        {/* Listen again soundbar toggle */}
        <div 
          className={`mt-6 py-4 px-5 rounded-2xl flex items-center justify-center gap-3 border border-white/20 hover:brightness-105 active:scale-97 transition-all ${cardTheme.audioGuideBg}`}
        >
          <Volume2 className="w-5 h-5 shrink-0 animate-pulse" />
          <span className="text-xs font-light uppercase tracking-[0.1em]">
            {t.speakAgain}
          </span>
        </div>

      </div>

      {/* Consistent Structured Bento Details */}
      <div className="flex flex-col gap-3.5 max-w-md mx-auto w-full text-left" id="structured-result-bento">
        {/* Card 1: Danger Signs Detected */}
        <div className="bg-white border border-brand-mauve rounded-2xl p-4.5 shadow-3xs flex flex-col justify-between gap-3">
          <div>
            <label className="text-xs font-light uppercase tracking-[0.08em] text-brand-dusty flex items-center gap-2 mb-2 select-none">
              <AlertTriangle className="w-4 h-4 text-brand-coral shrink-0" />
              <span>{currentLabels.dangerSigns}</span>
            </label>
            <p className="text-sm font-light text-slate-800 leading-relaxed">
              {result.dangerSignsText || (language === "hi" ? "कोई खतरे का निशान नहीं" : "No danger signs detected")}
            </p>
          </div>
          <div className="self-end mt-1">
            <AnyTextPlayable 
              id="tts-danger-signs"
              text={result.dangerSignsText || "No danger signs detected"}
              currentLang={language}
              speakText={speakText}
            />
          </div>
        </div>

        {/* Card 2: Clinical Evaluation Reason */}
        <div className="bg-white border border-brand-mauve rounded-2xl p-4.5 shadow-3xs flex flex-col justify-between gap-3">
          <div>
            <label className="text-xs font-light uppercase tracking-[0.08em] text-brand-dusty flex items-center gap-2 mb-2 select-none">
              <Info className="w-4 h-4 text-brand-amethyst shrink-0" />
              <span>{currentLabels.reason}</span>
            </label>
            <p className="text-sm font-light text-slate-700 italic leading-relaxed">
              "{result.reason || result.explanation}"
            </p>
          </div>
          <div className="self-end mt-1">
            <AnyTextPlayable
              id="tts-clinical-reason"
              text={result.reason || result.explanation || ""}
              currentLang={language}
              speakText={speakText}
            />
          </div>
        </div>

        {/* Card 3: Required Action */}
        <div className="bg-[#FAFDF9] border border-[#D1E6CE] rounded-2xl p-4.5 shadow-3xs flex flex-col justify-between gap-3">
          <div>
            <label className="text-xs font-light uppercase tracking-[0.08em] text-brand-emerald flex items-center gap-2 mb-2 select-none">
              <CheckCircle className="w-4 h-4 text-brand-emerald shrink-0" />
              <span>{currentLabels.action}</span>
            </label>
            <p className="text-sm font-light text-slate-800 leading-relaxed animate-pulse duration-3000">
              {result.actionLine || "Continue tracking health variables regularly."}
            </p>
          </div>
          <div className="self-end mt-1">
            <AnyTextPlayable
              id="tts-required-action"
              text={result.actionLine || "Continue tracking health variables regularly."}
              currentLang={language}
              speakText={speakText}
            />
          </div>
        </div>
      </div>

      {/* Card: WHILE YOU WAIT (Interactive auditory guidance cards for non-readers) */}
      {recommendation === "Refer urgently" && (
        <div className="bg-[#FFF6F7] border border-[#EAD0DE] rounded-3xl p-5 max-w-md mx-auto w-full text-left flex flex-col gap-4 animate-fade-in shadow-2xs" id="while-you-wait-auditory-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-coral animate-ping shrink-0" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#B04C5F]">
                {whileYouWaitLabels[language]?.title || whileYouWaitLabels.en.title}
              </h3>
            </div>
          </div>
          
          <p className="text-xs font-light tracking-wide text-slate-500 leading-normal -mt-2">
            {whileYouWaitLabels[language]?.subtitle || whileYouWaitLabels.en.subtitle}
          </p>

          {/* Core severe-case spoken instruction banner */}
          <div 
            onClick={() => {
              const textToSpeak = whileYouWaitLabels[language]?.mainSpoken || whileYouWaitLabels.en.mainSpoken;
              speakText(textToSpeak, language);
            }}
            className="bg-[#FFF0F2] hover:bg-[#FCE2E5] border border-brand-coral/30 rounded-2xl p-4 flex items-center justify-between gap-3.5 cursor-pointer transition-all active:scale-98 select-none"
            id="severe-spoken-banner"
          >
            <p className="text-sm font-semibold text-[#B04C5F] leading-snug">
              "{whileYouWaitLabels[language]?.mainSpoken || whileYouWaitLabels.en.mainSpoken}"
            </p>
            <div className="w-9 h-9 rounded-full bg-brand-coral/10 flex items-center justify-center text-brand-coral shrink-0 animate-pulse border border-brand-coral/20">
              <Volume2 className="w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-3.5 mt-1" id="supportive-steps-list">
            {(result && result.customWaitSteps && result.customWaitSteps.length > 0
              ? result.customWaitSteps
              : whileYouWaitSteps
            ).map((step: any) => {
              const stepText = step.text || (step as any)[`text${language}`] || step.texten;
              
              // Get the proper icon component dynamically
              let stepIcon = <Heart className="w-5 h-5 text-brand-amethyst" />;
              if (step.iconName === "Sun") {
                stepIcon = <Sun className="w-5 h-5 text-brand-amber" />;
              } else if (step.iconName === "ArrowLeftCircle") {
                stepIcon = <ArrowLeftCircle className="w-5 h-5 text-[#4D8C71]" />;
              } else if (step.iconName === "Eye") {
                stepIcon = <Eye className="w-5 h-5 text-[#3D7A94]" />;
              } else if (step.iconName === "Truck") {
                stepIcon = <Truck className="w-5 h-5 text-brand-amethyst" />;
              } else if (step.iconName === "AlertCircle") {
                stepIcon = <AlertCircle className="w-5 h-5 text-brand-coral" />;
              } else if (step.iconName === "Info") {
                stepIcon = <Info className="w-5 h-5 text-brand-amethyst" />;
              }

              return (
                <div 
                  key={step.id} 
                  onClick={() => speakText(stepText, language)}
                  className="bg-white border border-brand-mauve rounded-2xl p-4 flex items-center justify-between gap-4 shadow-3xs hover:border-brand-amethyst/40 hover:bg-brand-petal/10 cursor-pointer select-none active:scale-[0.99] transition-all"
                >
                  <div className="flex gap-3.5 items-start flex-1">
                    <div className="w-9 h-9 rounded-xl bg-brand-petal border border-brand-mauve flex items-center justify-center shrink-0">
                      {stepIcon}
                    </div>
                    <p className="text-sm font-light text-slate-800 leading-relaxed font-sans mt-0.5">
                      {stepText}
                    </p>
                  </div>
                  
                  {/* Speech button for this specific step so non-readers can tap to listen */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(stepText, language);
                    }}
                    className="w-10 h-10 rounded-full bg-brand-petal hover:bg-brand-mauve text-brand-amethyst hover:text-brand-plum flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-all shadow-3xs border border-brand-mauve"
                    title="Listen to this step"
                  >
                    <Volume2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Card 4: Immediate Emergency Action Steps (In transit or anticipation of care) */}
      <div className="bg-[#FFF8F8] border border-[#EAD0D0]/60 rounded-3xl p-5 max-w-md mx-auto w-full text-left flex flex-col gap-4 animate-fade-in shadow-3xs" id="emergency-steps-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-coral animate-ping shrink-0" />
            <h3 className="text-sm font-light uppercase tracking-[0.08em] text-[#B04C5F] font-sans">
              {emergencyData.title}
            </h3>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {emergencyData.steps.map((step, idx) => (
            <div key={idx} className="bg-white border border-[#EAD0D0]/40 rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-3xs">
              <div className="flex gap-3 items-start">
                <span className="w-5.3 h-5.3 rounded-full bg-brand-petal text-brand-amethyst border border-brand-mauve font-light text-xs flex items-center justify-center shrink-0 select-none">
                  {idx + 1}
                </span>
                <p className="text-sm font-light text-slate-800 leading-relaxed font-sans">
                  {step}
                </p>
              </div>
              <div className="self-end mt-1 border-t border-rose-50/50 pt-1.5 w-full flex justify-end">
                <AnyTextPlayable
                  id={`tts-emergency-step-${idx}`}
                  text={step}
                  currentLang={language}
                  speakText={speakText}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Clarifying Question Panel (If symptoms are vague) */}
      {result.clarifyingQuestion && result.clarifyingQuestion.trim().length > 0 && (
        <div className="bg-[#FFFDF4] border border-brand-amber/30 rounded-3xl p-5 max-w-md mx-auto w-full text-left flex flex-col gap-4 animate-fade-in shadow-2xs" id="interactive-clarification-card">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-amber animate-ping shrink-0" />
            <h3 className="text-sm font-light uppercase tracking-[0.08em] text-[#785E22]">
              {currentLabels.clarifyTitle}
            </h3>
          </div>

          <div 
            onClick={() => speakText(result.clarifyingQuestion!, language)}
            className="bg-white hover:bg-slate-50 border border-brand-amber/30 rounded-2xl p-4.5 flex items-center justify-between gap-3.5 cursor-pointer transition-all active:scale-98"
          >
            <p className="text-sm font-light text-slate-800 leading-relaxed">
              "{result.clarifyingQuestion}"
            </p>
            <div className="w-8 h-8 rounded-full bg-brand-amber/10 flex items-center justify-center text-brand-amber shrink-0 animate-pulse">
              <Volume2 className="w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="relative">
              <textarea
                value={clarifyAnswer}
                onChange={(e) => setClarifyAnswer(e.target.value)}
                placeholder={currentLabels.answerPlaceholder}
                className="w-full h-24 p-3.5 bg-white rounded-xl border border-brand-mauve focus:border-brand-amber focus:outline-none text-sm font-light placeholder-brand-dusty/60 leading-relaxed resize-none shadow-3xs"
              />
              <button
                type="button"
                onClick={isListeningClarify ? stopClarifyListening : startClarifyListening}
                className={`absolute right-3.5 bottom-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                  isListeningClarify ? 'bg-brand-coral text-white animate-pulse' : 'bg-brand-petal text-brand-purple-dark border border-brand-mauve hover:bg-brand-mauve/45'
                }`}
              >
                {isListeningClarify ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>

            {clarifyMicMessage && (
              <span className="text-xs text-brand-dusty font-light italic block pl-1">
                {clarifyMicMessage}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClarifySubmit}
            disabled={!clarifyAnswer.trim()}
            className={`w-full py-4 px-6 rounded-2xl font-light text-xs uppercase tracking-[0.1em] transition-all shadow-3xs active:scale-97 flex items-center justify-center gap-2 cursor-pointer min-h-[50px] ${
              clarifyAnswer.trim() ? 'bg-brand-plum hover:bg-[#3D478A] text-white border border-brand-mauve' : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-3.5 h-3.5 text-white/90" />
            <span>{currentLabels.submitAnswer}</span>
          </button>
        </div>
      )}

      {/* Start checkout again */}
      <div className="max-w-md mx-auto w-full mt-1.5">
        <button
          id="visual-start-next-patient"
          onClick={onReset}
          className="w-full py-4.5 px-6 bg-brand-plum hover:bg-[#3E4C90] text-white rounded-2xl text-xs font-light uppercase tracking-[0.1em] transition-all shadow-3xs active:scale-97 cursor-pointer text-center flex items-center justify-center gap-2.5 min-h-[51px]"
        >
          <ArrowLeft className="w-4 h-4 text-brand-mauve" />
          <span>{t.startNewBtn}</span>
        </button>
      </div>

    </div>
  );
}
