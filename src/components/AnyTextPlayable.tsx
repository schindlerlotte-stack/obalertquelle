import React, { useState } from "react";
import { Volume2, ChevronDown, Check, Loader2 } from "lucide-react";
import { LANGUAGES } from "../translations";

interface AnyTextPlayableProps {
  id?: string;
  text: string;
  currentLang: string;
  speakText: (text: string, lang: string) => void;
  className?: string;
  inline?: boolean;
}

export function AnyTextPlayable({
  id,
  text,
  currentLang,
  speakText,
  className = "",
  inline = false
}: AnyTextPlayableProps) {
  const [showSelector, setShowSelector] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>(currentLang);
  const [translationCache, setTranslationCache] = useState<Record<string, string>>({
    [currentLang]: text
  });

  const handlePlayLanguage = async (langKey: string) => {
    setSelectedLang(langKey);
    setShowSelector(false);

    // If already in cache, play instantly!
    if (translationCache[langKey]) {
      speakText(translationCache[langKey], langKey);
      return;
    }

    // Call API to translate dynamically
    setIsTranslating(true);
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text,
          targetLang: LANGUAGES[langKey]?.label || "English"
        })
      });
      const data = await response.json();
      const translated = data.translatedText || text;

      // Update cache
      setTranslationCache(prev => ({ ...prev, [langKey]: translated }));
      speakText(translated, langKey);
    } catch (e) {
      console.error("Translation stream failed, playing original:", e);
      speakText(text, langKey);
    } finally {
      setIsTranslating(false);
    }
  };

  const currentFlag = LANGUAGES[selectedLang]?.flag || LANGUAGES[currentLang]?.flag || "🔊";

  return (
    <div id={id} className={`inline-flex flex-col relative select-none ${className}`}>
      <div className="flex items-center gap-1.5">
        {/* Play Button */}
        <button
          type="button"
          onClick={() => handlePlayLanguage(selectedLang)}
          disabled={isTranslating}
          className={`flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-3xs active:scale-95 ${
            isTranslating
              ? "bg-slate-100 border-slate-200 text-slate-400 cursor-wait"
              : "bg-[#FAF4F7] hover:bg-[#F3EAF0] border-[#EAD0DE] text-brand-amethyst hover:text-brand-plum"
          }`}
          title={`Read aloud in ${LANGUAGES[selectedLang]?.label || selectedLang}`}
        >
          {isTranslating ? (
            <Loader2 className="w-3 h-3 animate-spin text-brand-amethyst" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
          <span>
            {isTranslating 
              ? (currentLang === "hi" ? "अनुवाद..." : "Translating...") 
              : `${currentFlag} Play`}
          </span>
        </button>

        {/* Language select trigger dropup */}
        <button
          type="button"
          onClick={() => setShowSelector(!showSelector)}
          className="flex items-center justify-center w-7 h-7 rounded-lg border border-[#EADCE4] hover:bg-slate-50 transition-all cursor-pointer"
          title="Change audio language"
        >
          <ChevronDown className={`w-3 h-3 text-brand-dusty transition-transform duration-200 ${showSelector ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Floating Language Popover */}
      {showSelector && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowSelector(false)} 
          />
          <div className="absolute top-9 left-0 z-50 bg-white border-2 border-[#EBDDE3] rounded-2xl p-2.5 shadow-lg w-52 max-h-64 overflow-y-auto animate-fade-in flex flex-col gap-1">
            <div className="text-[9px] font-black uppercase tracking-widest text-brand-amethyst px-1.5 pb-1 select-none border-b border-rose-50 mb-1">
              {currentLang === "hi" ? "भाषा का चयन करें" : "SELECT VOICE LANGUAGE"}
            </div>
            
            {Object.entries(LANGUAGES).map(([key, item]) => {
              const isSelected = selectedLang === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handlePlayLanguage(key)}
                  className={`flex items-center justify-between w-full p-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    isSelected 
                      ? "bg-[#FAF4F7] text-brand-plum font-extrabold" 
                      : "hover:bg-slate-50 text-slate-600 font-medium"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base leading-none select-none">{item.flag}</span>
                    <span className="leading-none">{item.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-amethyst shrink-0" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
