import { useEffect, useState } from "react";
import API from "@/api";
import { DrugCard } from "./DrugCard";
import { RiskBar } from "./RiskBar";
import { RiskChart } from "./RiskChart";
import { HealthScoreCard } from "./HealthScoreCard";
import { ExplainabilitySection } from "./ExplainabilitySection";

export function ResultsDashboard({ results }: { results: any }) {
  const [drugs, setDrugs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrugs = async () => {
      try {
        const riskPayload: Record<string, number> = {};

        results.diseaseRisks.forEach((r: any) => {
          riskPayload[r.disease.toLowerCase().replace(" ", "_")] = r.risk;
        });

        const response = await API.post("/recommend-drug", {
          risks: riskPayload,
        });

        setDrugs(response.data.recommended_drugs || []);
      } catch (err) {
        console.error("Drug fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDrugs();
  }, [results]);

  return (
    <div className="space-y-8">

      {/* 🔹 TOP GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        <HealthScoreCard score={results.overallHealthScore} />
        <div className="md:col-span-2">
          <RiskChart data={results.diseaseRisks} />
        </div>
      </div>

      {/* 🔹 RISK BARS */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Disease Risk Predictions</h2>
        {results.diseaseRisks.map((risk: any) => (
          <RiskBar
            key={risk.disease}
            label={risk.disease}
            value={risk.risk}
            level={risk.level}
            animate
          />
        ))}
      </div>

      {/* 🔹 DRUG RECOMMENDATIONS */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Drug Recommendations</h2>

        {loading ? (
          <p className="text-muted-foreground">Fetching recommendations…</p>
        ) : drugs.length === 0 ? (
          <p className="text-muted-foreground">
            No medications required at this time.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {drugs.map((drug, index) => (
              <DrugCard key={drug.id} drug={drug} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* 🔹 EXPLAINABILITY */}
      <ExplainabilitySection items={results.explainability} />
    </div>
  );
}
