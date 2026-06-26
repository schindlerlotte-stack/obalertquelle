import React, { useState, useEffect } from "react";
import { COUNTRIES, CountryData } from "../data/countries";
import { LANGUAGES } from "../translations";
import { Globe, ArrowRight, CheckCircle2, Volume2, Languages, Search, X } from "lucide-react";

interface SetupWizardProps {
  onComplete: (countryCode: string, langKey: string) => void;
  speakText: (text: string, lang: string) => void;
}

export const SetupWizard: React.FC<SetupWizardProps> = ({ onComplete, speakText }) => {
  const [step, setStep] = useState<"country" | "language">("country");
  const [selectedCountry, setSelectedCountry] = useState<string>("IN");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("en");
  const [countrySpoken, setCountrySpoken] = useState<boolean>(false);
  const [languageSpoken, setLanguageSpoken] = useState<boolean>(false);
  const [countryQuery, setCountryQuery] = useState("");

  // Automatically speak prompt on country selection mount
  useEffect(() => {
    if (step === "country" && !countrySpoken) {
      const timer = setTimeout(() => {
        speakText("Choose your country.", "en");
        setCountrySpoken(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [step, countrySpoken, speakText]);

  // Automatically speak prompt on language selection mount
  useEffect(() => {
    if (step === "language" && !languageSpoken) {
      const timer = setTimeout(() => {
        speakText("Choose your language.", "en");
        setLanguageSpoken(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [step, languageSpoken, speakText]);

  const handleCountrySelect = (country: CountryData) => {
    setSelectedCountry(country.code);
    speakText(country.voiceName, "en");

    // Pre-select first appropriate suggested language for clean UX defaults
    if (country.supportedLanguages.length > 0) {
      setSelectedLanguage(country.supportedLanguages[0]);
    }
    
    // Auto-proceed after a gentle timeout to allow hearing country name cleanly
    const timer = setTimeout(() => {
      setStep("language");
    }, 1100);
    return () => clearTimeout(timer);
  };

  const handleLanguageSelect = (langKey: string, langName: string) => {
    setSelectedLanguage(langKey);
    speakText(langName, langKey);
  };

  const submitSetup = () => {
    onComplete(selectedCountry, selectedLanguage);
  };

  return (
    <div 
      className="fixed inset-0 z-40 bg-brand-plum/40 backdrop-blur-md flex items-center justify-center p-5 select-none font-sans"
      id="setup-wizard-overlay"
    >
      <div 
        className="bg-white rounded-[32px] border-2 border-brand-mauve shadow-md w-full max-w-lg overflow-hidden flex flex-col p-6 sm:p-8 animate-fade-in transition-all"
        id="setup-wizard-card"
      >
        {/* Step indicator bubbles */}
        <div className="flex items-center justify-between mb-6" id="wizard-step-indicator-row">
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${step === "country" ? "bg-brand-coral scale-125" : "bg-brand-mauve"}`} />
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${step === "language" ? "bg-brand-coral scale-125" : "bg-brand-mauve"}`} />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-dusty leading-none">
            {step === "country" ? "Step 1 of 2 : Region" : "Step 2 of 2 : Language"}
          </span>
        </div>

        {step === "country" ? (
          /* ================= STEP 1: Country Selection ================= */
          <div className="flex flex-col flex-1 animate-fade-in" id="wizard-country-panel">
            <div className="flex items-center gap-3.5 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-brand-amethyst/15 flex items-center justify-center text-brand-amethyst">
                <Globe className="w-5 h-5 shrink-0" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-brand-plum tracking-wide font-serif leading-none">
                  Choose your country
                </h2>
                <span className="text-xs text-brand-dusty lowercase tracking-wide mt-1 block">
                  Select where you are located
                </span>
              </div>
            </div>

            {/* Prompt manual TTS button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-1">
              <button 
                onClick={() => speakText("Choose your country.", "en")}
                type="button"
                className="self-start flex items-center gap-1.5 py-1 px-3 bg-brand-petal hover:bg-brand-mauve border border-brand-mauve rounded-full text-[10px] text-brand-amethyst hover:text-brand-plum cursor-pointer transition-all font-bold"
                id="wizard-country-speaking-btn"
              >
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                Listen to prompt
              </button>

              <div className="relative flex-1 max-w-xs self-stretch sm:self-auto">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-brand-dusty pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search 25+ countries..."
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  className="w-full pl-8 pr-8 py-1.5 bg-brand-petal/25 border border-brand-mauve/80 rounded-lg text-xs text-brand-plum font-sans placeholder-brand-dusty focus:outline-none focus:ring-2 focus:ring-brand-coral/40"
                />
                {countryQuery && (
                  <button
                    type="button"
                    onClick={() => setCountryQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-dusty hover:text-brand-plum p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Grid of large country flags */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 overflow-y-auto max-h-[340px] pr-1 py-1" id="wizard-countries-grid">
              {COUNTRIES.filter((country) => 
                country.name.toLowerCase().includes(countryQuery.toLowerCase()) || 
                country.code.toLowerCase().includes(countryQuery.toLowerCase())
              ).map((country) => {
                const isSelected = selectedCountry === country.code;
                return (
                  <button
                    key={country.code}
                    id={`setup-country-btn-${country.code}`}
                    onClick={() => handleCountrySelect(country)}
                    type="button"
                    className={`p-5 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-3 cursor-pointer select-none active:scale-95 ${
                      isSelected
                        ? "bg-brand-petal border-brand-coral shadow-xs ring-4 ring-brand-coral/15"
                        : "bg-white hover:bg-brand-petal/40 border-brand-mauve hover:border-brand-dusty"
                    }`}
                  >
                    <span 
                      className="text-5xl drop-shadow-md select-none transform transition-transform group-hover:scale-110" 
                      role="img" 
                      aria-label={country.name}
                    >
                      {country.flag}
                    </span>
                    <div className="flex flex-col items-center">
                      <span className={`text-sm font-bold block ${isSelected ? "text-brand-coral" : "text-brand-plum"}`}>
                        {country.name}
                      </span>
                      <span className="text-[9px] text-brand-dusty font-mono tracking-wider uppercase mt-1">
                        {country.code}
                      </span>
                    </div>
                  </button>
                );
              })}
              {COUNTRIES.filter((country) => 
                country.name.toLowerCase().includes(countryQuery.toLowerCase()) || 
                country.code.toLowerCase().includes(countryQuery.toLowerCase())
              ).length === 0 && (
                <div className="col-span-2 py-10 text-center text-xs text-brand-dusty font-sans">
                  No matching countries found. Try another search.
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStep("language")}
                type="button"
                className="py-3 px-5 rounded-xl font-bold text-xs uppercase tracking-widest text-white bg-brand-amethyst hover:bg-brand-amethyst/95 transition-all flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
                id="wizard-proceed-to-lang-btn"
              >
                Next Step
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        ) : (
          /* ================= STEP 2: Language Selection ================= */
          <div className="flex flex-col flex-1 animate-fade-in" id="wizard-language-panel">
            <div className="flex items-center gap-3.5 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-brand-coral/10 flex items-center justify-center text-brand-coral">
                <Languages className="w-5 h-5 shrink-0" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-brand-plum tracking-wide font-serif leading-none">
                  Choose your language
                </h2>
                <span className="text-xs text-brand-dusty lowercase tracking-wide mt-1 block">
                  Select your preferred language
                </span>
              </div>
            </div>

            {/* Prompt manual TTS button */}
            <button 
              onClick={() => speakText("Choose your language.", "en")}
              type="button"
              className="self-start flex items-center gap-1.5 py-1 px-3 bg-brand-petal hover:bg-brand-mauve border border-brand-mauve rounded-full text-[10px] text-brand-amethyst hover:text-brand-plum cursor-pointer transition-all mb-4 mt-1 font-bold"
              id="wizard-lang-speaking-btn"
            >
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              Listen to prompt
            </button>

            {/* Highlighted recommended languages */}
            <div className="mb-3.5" id="wizard-suggested-langs-section">
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-dusty mb-1.5 block">
                Suggested languages for {COUNTRIES.find((c) => c.code === selectedCountry)?.name}:
              </span>
              <div className="flex flex-wrap gap-2">
                {COUNTRIES.find((c) => c.code === selectedCountry)?.supportedLanguages.map((langKey) => {
                  const val = LANGUAGES[langKey];
                  if (!val) return null;
                  return (
                    <button
                      key={langKey}
                      onClick={() => handleLanguageSelect(langKey, val.label)}
                      id={`setup-lang-suggested-${langKey}`}
                      className={`py-1.5 px-3.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                        selectedLanguage === langKey
                          ? "bg-brand-coral text-white border-2 border-brand-coral shadow-xs scale-102"
                          : "bg-white border-2 border-brand-mauve text-brand-plum hover:bg-brand-petal"
                      }`}
                    >
                      {val.flag} {val.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Complete grid of all available languages */}
            <span className="text-[10px] uppercase font-bold tracking-wider text-brand-dusty mb-1.5 block">
              All Available Languages:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto max-h-[190px] pr-1 py-1" id="wizard-all-languages-grid">
              {Object.entries(LANGUAGES).map(([langKey, val]) => {
                const isSelected = selectedLanguage === langKey;
                return (
                  <button
                    key={langKey}
                    id={`setup-lang-btn-${langKey}`}
                    onClick={() => handleLanguageSelect(langKey, val.label)}
                    type="button"
                    className={`py-2 px-3 rounded-xl border transition-all flex items-center justify-start gap-2.5 cursor-pointer text-left select-none active:scale-95 text-xs ${
                      isSelected
                        ? "bg-brand-petal border-brand-coral ring-2 ring-brand-coral/20 font-bold"
                        : "bg-white hover:bg-brand-petal/20 border-brand-mauve"
                    }`}
                  >
                    <span className="text-lg shrink-0">{val.flag}</span>
                    <div className="flex flex-col min-w-0">
                      <span className={`leading-tight truncate ${isSelected ? "text-brand-coral" : "text-brand-plum"}`}>
                        {val.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Back & Submit triggers */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                onClick={() => setStep("country")}
                type="button"
                className="py-3 px-4 rounded-xl font-medium text-xs text-brand-dusty hover:text-brand-plum bg-transparent hover:bg-brand-petal border border-transparent hover:border-brand-mauve cursor-pointer transition-all"
                id="wizard-prev-step-btn"
              >
                Go Back
              </button>

              <button
                onClick={submitSetup}
                type="button"
                className="py-3 px-6 rounded-xl font-bold text-xs uppercase tracking-widest text-white bg-brand-coral hover:bg-brand-coral/95 transition-all flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
                id="wizard-complete-setup-btn"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Start Triage
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
