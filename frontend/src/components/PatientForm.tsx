import { useState } from "react";
import API from "@/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { FileUp, Loader2, Activity, Stethoscope } from "lucide-react";
import { toast } from "sonner";

interface PatientFormProps {
  onSubmit: (data: { filename: string }) => void;
  isLoading: boolean;
}

export function PatientForm({ onSubmit, isLoading }: PatientFormProps) {
  const [medicalReport, setMedicalReport] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/gif", "application/pdf"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload an image or PDF file");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size should be less than 10MB");
      return;
    }

    setMedicalReport(file);
    toast.success("Medical report selected");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!medicalReport) {
      toast.error("Please upload a medical report");
      return;
    }

    try {
      // 🔹 Upload medical report
      const fileData = new FormData();
      fileData.append("file", medicalReport);

      const uploadRes = await API.post("/upload-report", fileData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // 🔹 Pass filename to Index.tsx
      onSubmit({
        filename: uploadRes.data.filename,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload medical report");
    }
  };

  return (
    <Card className="card-shadow border-0">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Stethoscope className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">Medical Report Analysis</CardTitle>
            <CardDescription>
              Upload your medical report for AI-driven disease risk prediction
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <FileUp className="h-4 w-4" />
              Medical Report (Image / PDF)
            </Label>

            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/30 p-8">
              <FileUp className="mb-3 h-8 w-8 text-muted-foreground" />

              <Label htmlFor="report" className="cursor-pointer text-center">
                <span className="font-medium text-primary">Choose Medical Report</span>
                <p className="mt-1 text-xs text-muted-foreground">
                  JPG, PNG, PDF (Max 10MB)
                </p>
              </Label>

              <Input
                id="report"
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              {medicalReport && (
                <p className="mt-3 text-sm text-success">
                  ✓ {medicalReport.name}
                </p>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing Report...
              </>
            ) : (
              <>
                <Activity className="mr-2 h-4 w-4" />
                Analyze Medical Report
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
