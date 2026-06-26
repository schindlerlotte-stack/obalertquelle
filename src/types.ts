export interface CustomWaitStep {
  id: string;
  text: string;
  iconName: "Heart" | "Sun" | "ArrowLeftCircle" | "Eye" | "Truck" | "AlertCircle" | "Info";
}

export interface SymptomAnalysisResult {
  recommendation: "Refer urgently" | "Monitor closely" | "Routine";
  explanation: string;
  dangerSignsMatched: string[];
  urgencyLevel: "HIGH" | "MEDIUM" | "LOW";
  dangerSignsText: string;
  reason: string;
  actionLine: string;
  clarifyingQuestion?: string;
  customWaitSteps?: CustomWaitStep[];
}

export interface AssessmentHistoryItem {
  id: string;
  timestamp: string;
  symptomInput: string;
  result: SymptomAnalysisResult;
  patientNamePlaceholder?: string;
}

export interface WHODangerSign {
  id: string;
  name: string;
  category: string;
  description: string;
  keywordHint: string;
}
