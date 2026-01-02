import { AlertCircle } from "lucide-react";

export function MedicalDisclaimer() {
  return (
    <div className="rounded-lg border border-warning/30 bg-warning/5 p-4">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
        <div className="space-y-1">
          <h4 className="text-sm font-semibold text-foreground">Medical Disclaimer</h4>
          <p className="text-xs leading-relaxed text-muted-foreground">
            This AI-powered health risk prediction and drug recommendation system is for informational 
            purposes only. It is not intended to replace professional medical advice, diagnosis, or treatment. 
            Always seek the advice of your physician or other qualified health provider with any questions 
            you may have regarding a medical condition. Never disregard professional medical advice or 
            delay in seeking it because of information provided by this system.
          </p>
        </div>
      </div>
    </div>
  );
}
