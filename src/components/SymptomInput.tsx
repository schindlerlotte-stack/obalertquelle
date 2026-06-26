import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Send, Camera, Trash2, Volume2, AlertCircle, Sparkles, Plus, Minus, Keyboard } from "lucide-react";
import { TRANSLATIONS } from "../translations";
import { AnyTextPlayable } from "./AnyTextPlayable";

interface SymptomInputProps {
  symptoms: string;
  setSymptoms: React.Dispatch<React.SetStateAction<string>>;
  isAnalyzing: boolean;
  onAnalyze: (overrideSymptoms?: string) => void;
  language: string;
  attachedImage: string | null;
  setAttachedImage: (img: string | null) => void;
  speakText: (text: string, lang: string) => void;
}

// Custom localized mapping of the 11 danger signs
interface DangerSign {
  id: string;
  en: string;
  hi: string;
  sw: string;
  es: string;
  fr: string;
  pt: string;
  icon: React.ReactNode;
  colorTheme: string; // Tailwind bg-class for background color
}

// Beautiful customized vector icons for each of the 11 danger signs
const BloodDropIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-red-500 animate-pulse" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C12 2 5 10 5 15C5 18.866 8.134 22 12 22C15.866 22 19 18.866 19 15C19 10 12 2 12 2Z" fill="currentColor" />
    <path d="M12 5C12 5 8 10 8 14C8 16.209 9.79 18 12 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const HeadacheIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-amber-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C16.4183 22 20 18.4183 20 14C20 9.58172 16.4183 6 12 6C7.58172 6 4 9.58172 4 14C4 18.4183 7.58172 22 12 22Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 12L7 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 12L17 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 2L10 5H14L12 2Z" fill="currentColor" />
    <path d="M12 12L12 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.5" fill="currentColor" />
  </svg>
);

const VisionIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-sky-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M4 8L6 10M18 14l2 2M18 8l-2 2M6 14l-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" />
  </svg>
);

const ConvulsionsIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-rose-600 animate-bounce" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L3 14H12L10 22L20 10H11L13 2Z" fill="currentColor" />
    <path d="M4 4L2 6M22 18l-2 2M21 4l-2 2M3 18l2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SwellingIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-purple-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="8" width="14" height="12" rx="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="9" cy="12" r="1" fill="currentColor" />
    <circle cx="15" cy="12" r="1" fill="currentColor" />
    <path d="M12 16C12 16 11 18 10 18H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 8V4C8 3 9 2 10 2H14C15 2 16 3 16 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const FeverIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-red-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 4v10.3a3 3 0 1 1-4 0V4a2 2 0 1 1 4 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 14v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="18" r="1.5" fill="currentColor" />
    <path d="M17 7h2M17 11h2M17 15h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const AbdominalPainIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-orange-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor" />
    <path d="M12 5c-3.866 0-7 3.134-7 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const VomitingIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 18c3.3137 0 6-2.6863 6-6s-2.6863-6-6-6-6 2.6863-6 6 2.6863 6 6 6z" stroke="currentColor" strokeWidth="2" />
    <path d="M8 12C8 12 10 9 12 9s4 3 4 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 15h4v3h-4v-3z" fill="currentColor" />
    <path d="M12 18v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 2" />
  </svg>
);

const BabyIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-indigo-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 8C9.79086 8 8 9.79086 8 12c0 2.2091 1.79086 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="11.5" cy="11.5" r="1" fill="currentColor" />
    <path d="M10 14.5c.5.3 1 .3 1.5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="15" cy="11.5" r="1.5" fill="currentColor" className="animate-ping" />
  </svg>
);

const UnconsciousIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 5v4M10 7h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M19 19C19 15.134 15.866 12 12 12S5 15.134 5 19v3h14v-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const BreathingIcon = () => (
  <svg className="w-8 h-8 shrink-0 text-cyan-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4C10.5 4 9 5.5 9 7v6c0 1.5 1.5 3 3 3s3-1.5 3-3V7c0-1.5-1.5-3-3-3z" stroke="currentColor" strokeWidth="2" />
    <path d="M6 9h2v4H6V9zM16 9h2v4h-2V9z" fill="currentColor" />
    <path d="M12 16v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M9 19h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Map of the 11 signs across different regional languages
const DANGER_SIGNS: DangerSign[] = [
  {
    id: "bleeding",
    en: "Vaginal bleeding",
    hi: "योनि से रक्तस्राव",
    sw: "Kuvuja damu ukeni",
    es: "Sangrado vaginal",
    fr: "Saignement vaginal",
    pt: "Sangramento vaginal",
    icon: <BloodDropIcon />,
    colorTheme: "bg-red-50/70 hover:bg-red-50 text-red-950 border-red-200"
  },
  {
    id: "headache",
    en: "Severe headache",
    hi: "तेज सिरदर्द",
    sw: "Maumivu makali ya kichwa",
    es: "Dolor de cabeza severo",
    fr: "Maux de tête graves",
    pt: "Dor de cabeça severa",
    icon: <HeadacheIcon />,
    colorTheme: "bg-amber-50/70 hover:bg-amber-50 text-amber-950 border-amber-200"
  },
  {
    id: "vision",
    en: "Blurred vision",
    hi: "धुंधला दिखना",
    sw: "Kuona maluelue",
    es: "Visión borrosa",
    fr: "Vision floue",
    pt: "Visão turva",
    icon: <VisionIcon />,
    colorTheme: "bg-sky-50/70 hover:bg-sky-50 text-sky-950 border-sky-200"
  },
  {
    id: "convulsions",
    en: "Convulsions or fits",
    hi: "दौरे या झटके आना",
    sw: "Degedege au kifafa",
    es: "Convulsiones",
    fr: "Convulsions",
    pt: "Convulsões",
    icon: <ConvulsionsIcon />,
    colorTheme: "bg-rose-50/70 hover:bg-rose-50 text-rose-950 border-rose-200"
  },
  {
    id: "swelling",
    en: "Swelling of the face or hands",
    hi: "चेहरे या हाथों की सूजन",
    sw: "Uvimbe wa uso au mikono",
    es: "Hinchazón de cara o manos",
    fr: "Gonflement du visage ou des mains",
    pt: "Inchaço no rosto ou mãos",
    icon: <SwellingIcon />,
    colorTheme: "bg-purple-50/70 hover:bg-purple-50 text-purple-950 border-purple-200"
  },
  {
    id: "fever",
    en: "High fever",
    hi: "तेज बुखार",
    sw: "Homa kali",
    es: "Fiebre alta",
    fr: "Forte fièvre",
    pt: "Febre alta",
    icon: <FeverIcon />,
    colorTheme: "bg-red-50/60 hover:bg-red-50 text-red-950 border-red-150"
  },
  {
    id: "pain",
    en: "Severe abdominal pain",
    hi: "पेट में तेज दर्द",
    sw: "Maumivu makali ya tumbo",
    es: "Dolor abdominal severo",
    fr: "Douleur abdominale sévère",
    pt: "Dor abdominal severa",
    icon: <AbdominalPainIcon />,
    colorTheme: "bg-orange-50/70 hover:bg-orange-50 text-orange-950 border-orange-200"
  },
  {
    id: "vomiting",
    en: "Severe vomiting",
    hi: "तेज उल्टी होना",
    sw: "Kutapika sana",
    es: "Vómito severo",
    fr: "Vomissements sévères",
    pt: "Vômito severo",
    icon: <VomitingIcon />,
    colorTheme: "bg-emerald-50/70 hover:bg-emerald-50 text-emerald-950 border-emerald-200"
  },
  {
    id: "movement",
    en: "Reduced or absent fetal movement",
    hi: "भ्रूण की हलचल कम होना",
    sw: "Kupungua kwa mtetemeko wa mtoto",
    es: "Movimiento fetal reducido",
    fr: "Mouvements du fœtus réduits",
    pt: "Movimento fetal reduzido",
    icon: <BabyIcon />,
    colorTheme: "bg-indigo-50/70 hover:bg-indigo-50 text-indigo-950 border-indigo-200"
  },
  {
    id: "unconscious",
    en: "Loss of consciousness",
    hi: "बेहोश होना",
    sw: "Kupoteza fahamu",
    es: "Pérdida de conciencia",
    fr: "Perte de conscience",
    pt: "Perda de consciência",
    icon: <UnconsciousIcon />,
    colorTheme: "bg-slate-50/70 hover:bg-slate-50 text-slate-950 border-slate-200"
  },
  {
    id: "breathing",
    en: "Fast or difficult breathing",
    hi: "तेज सांस या सांस लेने में तकलीफ",
    sw: "Kupumua haraka au kwa shida",
    es: "Respiración rápida o difícil",
    fr: "Respiration rapide ou difficile",
    pt: "Respiração rápida ou difícil",
    icon: <BreathingIcon />,
    colorTheme: "bg-cyan-50/70 hover:bg-cyan-50 text-cyan-950 border-cyan-200"
  }
];

export function SymptomInput({
  symptoms,
  setSymptoms,
  isAnalyzing,
  onAnalyze,
  language,
  attachedImage,
  setAttachedImage,
  speakText
}: SymptomInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [micStateMessage, setMicStateMessage] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [hasJustRecorded, setHasJustRecorded] = useState(false);
  const [gestationalAge, setGestationalAge] = useState<number>(24);
  
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Escape special chars for regex replacement
  const escapeRegExp = (str: string) => {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };

  // Safe toggler for the 11 major visual obstetric danger signs
  const handleToggleDangerSign = (sign: DangerSign) => {
    const activeName = (sign as any)[language] || sign.en;
    const lowerSymptoms = symptoms.toLowerCase();
    const lowerName = activeName.toLowerCase();
    
    let isSelected = lowerSymptoms.includes(lowerName);
    let newSymptoms = symptoms.trim();
    
    if (isSelected) {
      // Remove it cleanly
      const regex = new RegExp(`[,\\s]*${escapeRegExp(activeName)}[,\\s]*`, "gi");
      newSymptoms = newSymptoms.replace(regex, " ").trim();
      newSymptoms = newSymptoms
        .replace(/^[,\s]+|[,\s]+$/g, "")
        .replace(/\s*,\s*,/g, ",")
        .replace(/\s+/g, " ")
        .trim();
        
      const removeMsg = language === "hi" ? `हटाया गया: ${activeName}` : `Removed: ${activeName}`;
      speakText(removeMsg, language);
    } else {
      // Add it cleanly
      newSymptoms = newSymptoms ? `${newSymptoms}, ${activeName}` : activeName;
      speakText(activeName, language);
    }
    
    setSymptoms(newSymptoms);
  };

  // Check speech support on mount
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }
  }, []);

  const startListening = () => {
    setMicStateMessage(null);
    setValidationError(null);
    setHasJustRecorded(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStateMessage(language === "hi" ? "माइक चालू नहीं है।" : "Microphone not supported on this device.");
      setSpeechSupported(false);
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        stream.getTracks().forEach(track => track.stop());

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
          setSpeechSupported(false);
          setMicStateMessage("Speech features are unavailable.");
          return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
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
        else if (language === "ur") recognition.lang = "ur-PK";
        else if (language === "mr") recognition.lang = "mr-IN";
        else if (language === "ta") recognition.lang = "ta-IN";
        else if (language === "ha") recognition.lang = "ha-NG";
        else recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsListening(true);
          setMicStateMessage(t.recordingActive || "Listening closely... Speak now.");
        };

        recognition.onerror = (event: any) => {
          console.error("Speech Recognition Error:", event.error);
          setIsListening(false);
          setMicStateMessage("Could not capture voice. Please speak again.");
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setSymptoms((prev) => {
              const cleaned = prev.trim();
              return cleaned ? `${cleaned} ${transcript}` : transcript;
            });
            setHasJustRecorded(true);
            setMicStateMessage(t.reviewAndEdit || "Voice input captured!");
            
            setTimeout(() => {
              textInputRef.current?.focus();
            }, 50);
          }
        };

        recognition.start();
      })
      .catch((err) => {
        console.error("Microphone Blocked:", err);
        setIsListening(false);
        setSpeechSupported(false);
        setMicStateMessage("Microphone blocked or unavailable.");
      });
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error(e);
      }
    }
    setIsListening(false);
  };

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValidationError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachedImage(reader.result as string);
        speakText(t.photoAttached || "Photo attached successfully.", language);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSymptoms(e.target.value);
  };

  const handleValidateAndSubmit = () => {
    const cleanSymptoms = symptoms.trim();
    if (!cleanSymptoms && !attachedImage) {
      const suggestMsg = 
        language === "hi" ? "कृपया लक्षण को दर्ज करें या फोटो संलग्न करें।" :
        "Please describe patient symptoms (using microphone, cards, or keyboard) or attach a supportive photo.";
      setValidationError(suggestMsg);
      speakText(suggestMsg, language);
      return;
    }

    setValidationError(null);
    // Append Gestational Age strictly and transparently to symptom transcript so Gemini gets context correctly
    const finalFormattedSymptoms = `[Gestational Age: ${gestationalAge} weeks] ${cleanSymptoms}`;
    onAnalyze(finalFormattedSymptoms);
  };

  return (
    <div id="maternal-visual-input-panel" className="flex flex-col gap-5 px-4 sm:px-5">
      
      {/* 1. GESTATIONAL AGE STEPPER (Visual + / - with no typing, fully localized) */}
      <div className="bg-white rounded-2xl p-4.5 border border-brand-mauve shadow-3xs flex flex-col items-center gap-3.5 text-center" id="gestational-age-stepper-card">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-brand-plum uppercase tracking-[0.1em]">
            {language === 'hi' ? 'गर्भावस्था की अवधि (सप्ताह)' : 'GESTATIONAL AGE (WEEKS)'}
          </span>
          <span className="text-[10px] text-brand-dusty font-light leading-none mt-1">
            {language === 'hi' ? 'घटाने या बढ़ाने के लिए प्लस/माइनस बटन दबाएं' : 'use + / − buttons to adjust weeks'}
          </span>
        </div>
        
        <div className="flex items-center gap-7 justify-center">
          <button
            type="button"
            onClick={() => {
              const newVal = Math.max(4, gestationalAge - 1);
              setGestationalAge(newVal);
              speakText(language === 'hi' ? `${newVal} सप्ताह` : `${newVal} weeks`, language);
            }}
            disabled={isAnalyzing}
            className="w-12 h-12 rounded-full border-2 border-brand-mauve bg-brand-petal text-brand-amethyst hover:bg-brand-mauve/25 flex items-center justify-center font-bold text-xl active:scale-90 transition-all select-none cursor-pointer disabled:opacity-50"
          >
            −
          </button>
          
          <div className="flex flex-col items-center leading-none">
            <span className="text-4xl font-black text-brand-plum tracking-tight font-serif">
              {gestationalAge}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-brand-dusty mt-1 font-bold">
              {language === 'hi' ? 'सप्ताह' : 'weeks'}
            </span>
          </div>
          
          <button
            type="button"
            onClick={() => {
              const newVal = Math.min(42, gestationalAge + 1);
              setGestationalAge(newVal);
              speakText(language === 'hi' ? `${newVal} सप्ताह` : `${newVal} weeks`, language);
            }}
            disabled={isAnalyzing}
            className="w-12 h-12 rounded-full border-2 border-brand-mauve bg-brand-petal text-brand-amethyst hover:bg-brand-mauve/25 flex items-center justify-center font-bold text-xl active:scale-90 transition-all select-none cursor-pointer disabled:opacity-50"
          >
            +
          </button>
        </div>
      </div>

      {/* 2. VOICE AND PHOTO INPUT (Main central big features with minimal text) */}
      <div className="bg-white rounded-3xl p-5 shadow-3xs border border-brand-mauve flex flex-col gap-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          
          {/* Centered Large Microphone Feature */}
          <div className="flex flex-col items-center text-center gap-2 border-b sm:border-b-0 sm:border-r border-brand-mauve/45 pb-4 sm:pb-0 sm:pr-4">
            {speechSupported ? (
              <>
                <button
                  id="giant-circle-mic-button"
                  type="button"
                  onClick={handleMicToggle}
                  disabled={isAnalyzing}
                  className={`w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-md select-none cursor-pointer active:scale-95 border-2 ${
                    isListening
                      ? "bg-brand-coral border-white text-white animate-pulse shadow-md"
                      : "bg-[#231A60] text-white hover:bg-[#1A124D] border-brand-petal"
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-10 h-10" />
                  ) : (
                    <Mic className="w-10 h-10" />
                  )}
                </button>
                <span className="text-[11px] font-bold tracking-[0.08em] text-brand-plum uppercase leading-none mt-1">
                  {isListening ? t.recordingActive : t.tapToSpeak}
                </span>
              </>
            ) : (
              <div className="flex items-center gap-2 text-xs font-light text-brand-dusty bg-brand-petal py-2.5 px-4 rounded-xl border border-brand-mauve w-full justify-center">
                <span>Voice input unavailable on this browser</span>
              </div>
            )}
          </div>

          {/* Photo Attachment Feature */}
          <div className="flex flex-col items-center text-center gap-2">
            {!attachedImage ? (
              <label
                id="camera-snap-target-big"
                htmlFor="symptom-image-camera-capture"
                className="w-24 h-24 rounded-full bg-brand-petal hover:bg-brand-mauve/30 border-2 border-brand-mauve/70 text-brand-amethyst flex flex-col items-center justify-center cursor-pointer shadow-3xs select-none transition-all active:scale-95 gap-1.5"
              >
                <Camera className="w-9 h-9" />
                <span className="text-[9px] font-bold uppercase tracking-wider leading-none text-brand-plum">{language === 'hi' ? 'फोटो' : 'PHOTO'}</span>
              </label>
            ) : (
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-brand-coral bg-white shadow-3xs flex items-center justify-center animate-fade-in group">
                <img src={attachedImage} alt="Symptom Clip" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button
                  type="button"
                  onClick={() => {
                    setAttachedImage(null);
                    speakText("Photo cleared", language);
                  }}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-200 cursor-pointer"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            )}
            <span className="text-[11px] font-bold tracking-[0.08em] text-brand-plum uppercase leading-none mt-1">
              {attachedImage ? (language === 'hi' ? 'फोटो लोड हो गयी' : 'PHOTO ATTACHED') : (language === 'hi' ? 'कैमरा फोटो' : 'ATTACH CLINICAL PHOTO')}
            </span>
            <input
              id="symptom-image-camera-capture"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageFileChange}
              className="hidden"
              disabled={isAnalyzing}
            />
          </div>

        </div>

        {micStateMessage && (
          <div id="mic-update-message" className="bg-brand-petal border border-brand-mauve/65 rounded-xl px-4 py-2.5 text-xs text-brand-plum flex items-center justify-center gap-1.5 animate-fade-in w-full text-center">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-amethyst animate-ping shrink-0" />
            <span className="font-light">{micStateMessage}</span>
          </div>
        )}

        {/* Text Area (View / Edit Transcripts) */}
        <div className="flex flex-col gap-1.5 text-left border-t border-brand-mauve/45 pt-3">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-brand-dusty uppercase tracking-[0.08em] block">
              {language === 'hi' ? 'लक्षण विवरण समीक्षा:' : 'Symptom transcript review:'}
            </label>
            <AnyTextPlayable
              id="symptoms-feedback-play-tts"
              text={symptoms.trim() || "No symptoms specified yet."}
              currentLang={language}
              speakText={speakText}
            />
          </div>
          
          <textarea
            ref={textInputRef}
            id="maternal-editable-text-field"
            value={symptoms}
            onChange={handleTextareaChange}
            placeholder={
              language === 'hi' 
                ? 'बोले गए लक्षण यहाँ दिखाई देंगे। आप इन्हें स्वयं भी बदल सकते हैं...' 
                : 'Spoken transcript or selected signs will appear here. You can also type or make edits...'
            }
            className="w-full h-20 p-2.5 bg-slate-50 hover:bg-slate-50/55 focus:bg-white rounded-xl border border-brand-mauve/60 focus:border-brand-amethyst focus:outline-none transition-all placeholder-brand-dusty/60 text-xs font-light text-slate-800 leading-relaxed resize-none"
            disabled={isAnalyzing}
          />
        </div>

      </div>

      {/* 3. OBSTETRIC DANGER SIGNS (Large visual picture cards that speak when tapped) */}
      <div className="bg-white border border-brand-mauve rounded-3xl p-4.5 text-left flex flex-col gap-3 shadow-2xs">
        <div className="flex items-center justify-between gap-2 border-b border-rose-50/50 pb-2">
          <span className="text-xs font-bold uppercase text-brand-plum tracking-[0.08em] block text-left">
            {language === 'hi' ? 'खतरे के संकेत स्पर्श करें (बोलने के लिए दबाएं):' : 'TAP DANGER SIGNS (TAP TO HEAR & SELECT):'}
          </span>
          <AnyTextPlayable
            id="tts-preset-warning-cards-header"
            text={
              language === 'hi' 
                ? 'दिए गए ११ प्रसवकालीन खतरे के लक्षणों को छूकर दर्ज करें।' 
                : 'Tap any of these eleven standard obstetric danger signs to select and play audible pronunciation.'
            }
            currentLang={language}
            speakText={speakText}
          />
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center" id="danger-preset-grid">
          {DANGER_SIGNS.map((sign) => {
            const activeName = (sign as any)[language] || sign.en;
            const isSelected = symptoms.toLowerCase().includes(activeName.toLowerCase());
            return (
              <button
                key={sign.id}
                id={`danger-sign-card-${sign.id}`}
                type="button"
                onClick={() => handleToggleDangerSign(sign)}
                disabled={isAnalyzing}
                className={`p-3.5 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 text-center cursor-pointer select-none active:scale-97 group ${sign.colorTheme} ${
                  isSelected
                    ? "ring-4 ring-brand-amethyst border-brand-amethyst shadow-xs"
                    : "border-brand-mauve/70 bg-white"
                }`}
              >
                {/* Large picture circular placeholder for the danger sign */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                  isSelected ? 'bg-white/90 shadow-2xs' : 'bg-brand-petal'
                }`}>
                  {sign.icon}
                </div>
                
                <span className="leading-tight font-semibold text-xs tracking-wide text-brand-plum mt-1 max-h-[32px] overflow-hidden text-ellipsis line-clamp-2">
                  {activeName}
                </span>

                {/* Micro selection pill */}
                <div className={`mt-1.5 px-2 py-0.5 rounded-full text-[8.5px] font-bold uppercase tracking-wider ${
                  isSelected ? 'bg-brand-amethyst text-white' : 'bg-brand-petal text-brand-dusty'
                }`}>
                  {isSelected ? (language === 'hi' ? 'चुना गया' : 'SELECTED') : (language === 'hi' ? 'स्पर्श करें' : 'TAP')}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Graceful Validation Alerts */}
      {validationError && (
        <div className="bg-rose-50/50 border border-brand-coral/30 rounded-2xl p-4 text-left flex gap-3 items-start text-sm text-brand-coral font-light leading-relaxed animate-shake">
          <AlertCircle className="w-5 h-5 text-brand-coral shrink-0 mt-0.5" />
          <span>{validationError}</span>
        </div>
      )}

      {/* 4. SUBMIT ASSESSMENT BUTTON */}
      <button
        id="giant-check-health-now-button"
        onClick={handleValidateAndSubmit}
        disabled={isAnalyzing}
        className={`w-full py-4 px-6 rounded-2xl font-semibold text-xs uppercase tracking-[0.1em] transition-all shadow-3xs active:scale-97 flex items-center justify-center gap-2.5 select-none cursor-pointer min-h-[50px] ${
          isAnalyzing
            ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
            : "bg-[#231A60] hover:bg-[#1A124D] border border-brand-mauve text-white shadow-sm"
        }`}
      >
        <Send className="w-4 h-4 text-white" />
        <span>{t.analyzeBtn || "CHECK HEALTH STATUS NOW"}</span>
      </button>

    </div>
  );
}
