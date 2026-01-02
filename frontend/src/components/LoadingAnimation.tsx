import { Activity, Brain, Heart, Pill } from "lucide-react";

export function LoadingAnimation() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-6 p-8">
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full medical-gradient">
          <Brain className="h-10 w-10 text-primary-foreground animate-pulse" />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 animate-bounce" style={{ animationDelay: '0ms' }}>
          <Heart className="h-5 w-5 text-destructive" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10 animate-bounce" style={{ animationDelay: '150ms' }}>
          <Activity className="h-5 w-5 text-success" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 animate-bounce" style={{ animationDelay: '300ms' }}>
          <Pill className="h-5 w-5 text-primary" />
        </div>
      </div>

      <div className="text-center">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Analyzing Health Data
        </h3>
        <p className="text-sm text-muted-foreground">
          Our AI is processing your information...
        </p>
      </div>
      
      <div className="w-48">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-full origin-left animate-pulse rounded-full medical-gradient" 
               style={{ animation: 'loading 2s ease-in-out infinite' }} />
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
