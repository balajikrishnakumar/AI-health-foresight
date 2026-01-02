import { Activity, Heart, Shield } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl medical-gradient">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-display font-bold tracking-tight text-foreground">
              HealthPredict AI
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Disease Risk & Drug Recommendation
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <Shield className="h-4 w-4 text-success" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <Heart className="h-4 w-4 text-destructive" />
            <span>AI-Powered</span>
          </div>
        </div>
      </div>
    </header>
  );
}
