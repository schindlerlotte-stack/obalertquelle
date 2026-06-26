import React from "react";
import { AlertTriangle } from "lucide-react";
import { TRANSLATIONS } from "../translations";

interface NoteBannerProps {
  language: string;
}

export function NoteBanner({ language }: NoteBannerProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  return (
    <div 
      id="decision-support-warning-banner"
      className="bg-amber-50 border-y border-amber-200 text-amber-950 px-4 py-3 text-xs font-bold flex items-start gap-2.5 shadow-xs text-left"
    >
      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" id="banner-warning-icon" />
      <div id="banner-warning-text" className="leading-relaxed">
        {t.disclaimer}
      </div>
    </div>
  );
}
