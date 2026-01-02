import { PatientData, AnalysisResult, DiseaseRisk, DrugRecommendation, ExplainabilityItem } from "@/types/health";

// Simulates API call to /predict
export async function analyzeHealthRisk(data: PatientData): Promise<AnalysisResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 3000));

  const diseaseRisks = calculateDiseaseRisks(data);
  const drugRecommendations = generateDrugRecommendations(diseaseRisks, data);
  const explainability = generateExplainability(data);
  const overallHealthScore = calculateOverallScore(data, diseaseRisks);

  return {
    diseaseRisks,
    drugRecommendations,
    explainability,
    overallHealthScore,
  };
}

function calculateDiseaseRisks(data: PatientData): DiseaseRisk[] {
  const risks: DiseaseRisk[] = [];

  // Diabetes Risk
  let diabetesRisk = 10;
  if (data.glucoseLevel > 126) diabetesRisk += 35;
  else if (data.glucoseLevel > 100) diabetesRisk += 20;
  if (data.age > 45) diabetesRisk += 15;
  if (data.physicalActivity === 'sedentary') diabetesRisk += 15;
  if (data.symptoms.includes('Frequent Urination')) diabetesRisk += 15;
  if (data.symptoms.includes('Persistent Thirst')) diabetesRisk += 15;
  diabetesRisk = Math.min(diabetesRisk, 95);

  risks.push({
    disease: 'Type 2 Diabetes',
    risk: diabetesRisk,
    level: diabetesRisk >= 60 ? 'high' : diabetesRisk >= 35 ? 'moderate' : 'low',
  });

  // Heart Disease Risk
  let heartRisk = 8;
  if (data.bloodPressureSystolic > 140) heartRisk += 25;
  else if (data.bloodPressureSystolic > 130) heartRisk += 15;
  if (data.cholesterol > 240) heartRisk += 25;
  else if (data.cholesterol > 200) heartRisk += 15;
  if (data.smoking) heartRisk += 20;
  if (data.symptoms.includes('Chest Pain')) heartRisk += 20;
  if (data.symptoms.includes('Irregular Heartbeat')) heartRisk += 15;
  if (data.age > 55) heartRisk += 10;
  heartRisk = Math.min(heartRisk, 95);

  risks.push({
    disease: 'Heart Disease',
    risk: heartRisk,
    level: heartRisk >= 60 ? 'high' : heartRisk >= 35 ? 'moderate' : 'low',
  });

  // Hypertension Risk
  let hypertensionRisk = 5;
  if (data.bloodPressureSystolic >= 140 || data.bloodPressureDiastolic >= 90) hypertensionRisk += 40;
  else if (data.bloodPressureSystolic >= 130 || data.bloodPressureDiastolic >= 80) hypertensionRisk += 25;
  if (data.smoking) hypertensionRisk += 15;
  if (data.alcohol === 'regular') hypertensionRisk += 15;
  if (data.symptoms.includes('Headaches')) hypertensionRisk += 10;
  hypertensionRisk = Math.min(hypertensionRisk, 95);

  risks.push({
    disease: 'Hypertension',
    risk: hypertensionRisk,
    level: hypertensionRisk >= 60 ? 'high' : hypertensionRisk >= 35 ? 'moderate' : 'low',
  });

  // Stroke Risk
  let strokeRisk = 5;
  if (data.bloodPressureSystolic > 140) strokeRisk += 20;
  if (data.smoking) strokeRisk += 15;
  if (data.age > 60) strokeRisk += 15;
  if (data.symptoms.includes('Numbness/Tingling')) strokeRisk += 15;
  if (data.symptoms.includes('Dizziness')) strokeRisk += 10;
  strokeRisk = Math.min(strokeRisk, 90);

  risks.push({
    disease: 'Stroke',
    risk: strokeRisk,
    level: strokeRisk >= 50 ? 'high' : strokeRisk >= 25 ? 'moderate' : 'low',
  });

  return risks.sort((a, b) => b.risk - a.risk);
}

function generateDrugRecommendations(risks: DiseaseRisk[], data: PatientData): DrugRecommendation[] {
  const recommendations: DrugRecommendation[] = [];

  const highRiskDiseases = risks.filter(r => r.level === 'high' || r.level === 'moderate');

  highRiskDiseases.forEach((risk, index) => {
    if (risk.disease === 'Type 2 Diabetes' && risk.risk > 40) {
      recommendations.push({
        id: `drug-${index}-1`,
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily with meals',
        reason: 'First-line treatment for managing blood glucose levels in pre-diabetic and diabetic patients.',
        warnings: [
          'May cause gastrointestinal side effects',
          'Avoid if you have kidney problems',
          'Monitor B12 levels with long-term use',
        ],
        forDisease: 'Diabetes Prevention',
      });
    }

    if (risk.disease === 'Heart Disease' && risk.risk > 35) {
      recommendations.push({
        id: `drug-${index}-2`,
        name: 'Atorvastatin',
        dosage: '20mg',
        frequency: 'Once daily at bedtime',
        reason: 'Reduces LDL cholesterol and cardiovascular risk. Shown to prevent heart attacks in high-risk patients.',
        warnings: [
          'Report any unexplained muscle pain',
          'Avoid grapefruit juice',
          'Regular liver function tests recommended',
        ],
        forDisease: 'Cardiovascular Protection',
      });
    }

    if (risk.disease === 'Hypertension' && risk.risk > 40) {
      recommendations.push({
        id: `drug-${index}-3`,
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily in the morning',
        reason: 'ACE inhibitor that effectively lowers blood pressure and protects kidney function.',
        warnings: [
          'May cause dry cough',
          'Monitor potassium levels',
          'Avoid during pregnancy',
        ],
        forDisease: 'Blood Pressure Control',
      });
    }

    if (risk.disease === 'Stroke' && risk.risk > 30) {
      recommendations.push({
        id: `drug-${index}-4`,
        name: 'Aspirin',
        dosage: '81mg',
        frequency: 'Once daily with food',
        reason: 'Low-dose aspirin helps prevent blood clots and reduces stroke risk in high-risk patients.',
        warnings: [
          'May increase bleeding risk',
          'Not recommended if you have stomach ulcers',
          'Consult doctor before surgery',
        ],
        forDisease: 'Stroke Prevention',
      });
    }
  });

  return recommendations.slice(0, 4);
}

function generateExplainability(data: PatientData): ExplainabilityItem[] {
  const items: ExplainabilityItem[] = [];

  // Blood Pressure
  if (data.bloodPressureSystolic > 140) {
    items.push({
      factor: 'High Blood Pressure',
      impact: 'negative',
      description: `Systolic BP of ${data.bloodPressureSystolic} mmHg is above the healthy range, increasing cardiovascular risk.`,
      icon: 'heart',
    });
  } else if (data.bloodPressureSystolic < 120) {
    items.push({
      factor: 'Normal Blood Pressure',
      impact: 'positive',
      description: 'Your blood pressure is within the optimal range, which is great for heart health.',
      icon: 'heart',
    });
  }

  // Glucose
  if (data.glucoseLevel > 126) {
    items.push({
      factor: 'Elevated Glucose',
      impact: 'negative',
      description: `Fasting glucose of ${data.glucoseLevel} mg/dL indicates possible diabetes. Medical evaluation recommended.`,
      icon: 'droplets',
    });
  } else if (data.glucoseLevel < 100) {
    items.push({
      factor: 'Healthy Glucose Levels',
      impact: 'positive',
      description: 'Your blood glucose is within the normal range, indicating good metabolic health.',
      icon: 'droplets',
    });
  }

  // Smoking
  if (data.smoking) {
    items.push({
      factor: 'Smoking Status',
      impact: 'negative',
      description: 'Smoking significantly increases risk of heart disease, stroke, and multiple cancers.',
      icon: 'cigarette',
    });
  } else {
    items.push({
      factor: 'Non-Smoker',
      impact: 'positive',
      description: 'Not smoking greatly reduces your risk of cardiovascular and respiratory diseases.',
      icon: 'cigarette',
    });
  }

  // Physical Activity
  if (data.physicalActivity === 'active' || data.physicalActivity === 'moderate') {
    items.push({
      factor: 'Active Lifestyle',
      impact: 'positive',
      description: 'Regular physical activity reduces disease risk and improves overall health outcomes.',
      icon: 'activity',
    });
  } else if (data.physicalActivity === 'sedentary') {
    items.push({
      factor: 'Sedentary Lifestyle',
      impact: 'negative',
      description: 'Low physical activity increases risk of obesity, diabetes, and cardiovascular disease.',
      icon: 'activity',
    });
  }

  // Age
  if (data.age > 55) {
    items.push({
      factor: 'Age Factor',
      impact: 'neutral',
      description: 'Age is a non-modifiable risk factor. Regular health screenings become more important.',
      icon: 'brain',
    });
  }

  // Cholesterol
  if (data.cholesterol > 240) {
    items.push({
      factor: 'High Cholesterol',
      impact: 'negative',
      description: `Total cholesterol of ${data.cholesterol} mg/dL is high, increasing atherosclerosis risk.`,
      icon: 'thermometer',
    });
  } else if (data.cholesterol < 200) {
    items.push({
      factor: 'Healthy Cholesterol',
      impact: 'positive',
      description: 'Your cholesterol levels are within the desirable range.',
      icon: 'thermometer',
    });
  }

  return items.slice(0, 6);
}

function calculateOverallScore(data: PatientData, risks: DiseaseRisk[]): number {
  let score = 100;

  // Deduct based on disease risks
  risks.forEach(risk => {
    if (risk.level === 'high') score -= 15;
    else if (risk.level === 'moderate') score -= 8;
    else score -= 2;
  });

  // Lifestyle adjustments
  if (data.smoking) score -= 10;
  if (data.alcohol === 'regular') score -= 5;
  if (data.physicalActivity === 'sedentary') score -= 8;
  if (data.physicalActivity === 'active') score += 5;

  // Symptom count penalty
  score -= data.symptoms.length * 2;

  return Math.max(20, Math.min(100, Math.round(score)));
}
