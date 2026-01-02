import { useState } from "react";
import API from "@/api";

import { Header } from "@/components/Header";
import { PatientForm } from "@/components/PatientForm";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

import { AnalysisResult } from "@/types/health";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (data: { filename: string }) => {
    setIsLoading(true);
    setResults(null);

    try {
      // 🔹 Call predict API with filename (JSON)
      const predictRes = await API.post(
        "/predict",
        { filename: data.filename },
        { headers: { "Content-Type": "application/json" } }
      );

      const riskPrediction = predictRes.data.risk_prediction;

      const diseaseRisks = Object.entries(riskPrediction).map(
        ([key, value]) => {
          const numericRisk = Number(value);
          const level: "high" | "moderate" | "low" =
            numericRisk > 0.7
              ? "high"
              : numericRisk > 0.4
              ? "moderate"
              : "low";

          return {
            disease: key.replace("_", " ").toUpperCase(),
            risk: numericRisk,
            level,
          };
        }
      );

      const analysisResult: AnalysisResult = {
        overallHealthScore: Math.round(
          (diseaseRisks.reduce((s, r) => s + r.risk, 0) /
            diseaseRisks.length) *
            100
        ),
        diseaseRisks,
        drugRecommendations: [],
        explainability: predictRes.data.explainability.map(
          (text: string) => ({
            factor: text,
            description: text,
            impact: "positive",
          })
        ),
      };

      setResults(analysisResult);
      toast.success("Health analysis completed!");
    } catch (error) {
      console.error(error);
      toast.error("Prediction failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container max-w-6xl px-4 py-8 md:px-6">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold md:text-3xl lg:text-4xl">
            AI-Driven Disease Risk Prediction
          </h1>
          <p className="mt-2 text-muted-foreground">
            & Personalized Drug Recommendation System
          </p>
        </div>

        {isLoading ? (
          <LoadingAnimation />
        ) : results ? (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setResults(null)} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              New Assessment
            </Button>
            <ResultsDashboard results={results} />
          </div>
        ) : (
          <PatientForm onSubmit={handleSubmit} isLoading={isLoading} />
        )}

        <div className="mt-8">
          <MedicalDisclaimer />
        </div>
      </main>
    </div>
  );
};

export default Index;
