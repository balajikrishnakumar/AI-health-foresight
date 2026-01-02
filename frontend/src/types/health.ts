export interface PatientData {
  age: number;
  gender: 'male' | 'female' | 'other';
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  glucoseLevel: number;
  cholesterol: number;
  smoking: boolean;
  alcohol: 'none' | 'occasional' | 'regular';
  physicalActivity: 'sedentary' | 'light' | 'moderate' | 'active';
  symptoms: string[];
  medicalReport?: File | null;
}

export interface DiseaseRisk {
  disease: string;
  risk: number; // 0-100
  level: 'low' | 'moderate' | 'high';
}

export interface DrugRecommendation {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  reason: string;
  warnings: string[];
  forDisease: string;
}

export interface ExplainabilityItem {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  description: string;
  icon: string;
}

export interface AnalysisResult {
  diseaseRisks: DiseaseRisk[];
  drugRecommendations: DrugRecommendation[];
  explainability: ExplainabilityItem[];
  overallHealthScore: number;
}
