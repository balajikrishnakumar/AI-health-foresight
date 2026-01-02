import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill } from "lucide-react";

export function DrugCard({
  drug,
  index,
}: {
  drug: any;
  index: number;
}) {
  if (!drug) return null;

  return (
    <Card className="card-shadow border-0 animate-fade-in">
      <CardHeader className="flex flex-row items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
          <Pill className="h-5 w-5 text-success" />
        </div>
        <CardTitle className="text-lg">{drug.name ?? "Unknown Drug"}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2 text-sm">
        <p>
          <strong>Purpose:</strong>{" "}
          {drug.purpose ?? "Not specified"}
        </p>

        <p>
          <strong>Dosage:</strong>{" "}
          {drug.dosage ?? "Consult physician"}
        </p>

        <p className="text-warning">
          <strong>Warning:</strong>{" "}
          {drug.warning ?? "No warnings"}
        </p>

        <p className="text-muted-foreground">
          Confidence:{" "}
          <span className="font-semibold">
            {Math.round((drug.confidence ?? 0) * 100)}%
          </span>
        </p>
      </CardContent>
    </Card>
  );
}
