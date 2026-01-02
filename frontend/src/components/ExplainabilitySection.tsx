import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExplainabilityItem } from "@/types/health";
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Heart, 
  Activity, 
  Cigarette, 
  Wine, 
  Scale,
  Droplets,
  Brain,
  Thermometer
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ExplainabilitySectionProps {
  items: ExplainabilityItem[];
}

const iconMap: Record<string, React.ElementType> = {
  heart: Heart,
  activity: Activity,
  cigarette: Cigarette,
  wine: Wine,
  scale: Scale,
  droplets: Droplets,
  brain: Brain,
  thermometer: Thermometer,
};

export function ExplainabilitySection({ items }: ExplainabilitySectionProps) {
  const getImpactStyles = (impact: 'positive' | 'negative' | 'neutral') => {
    switch (impact) {
      case 'positive':
        return {
          bg: 'bg-success/10',
          text: 'text-success',
          icon: TrendingDown,
        };
      case 'negative':
        return {
          bg: 'bg-destructive/10',
          text: 'text-destructive',
          icon: TrendingUp,
        };
      case 'neutral':
        return {
          bg: 'bg-muted',
          text: 'text-muted-foreground',
          icon: Minus,
        };
    }
  };

  return (
    <Card className="card-shadow border-0">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Brain className="h-5 w-5 text-accent" />
          </div>
          <div>
            <CardTitle className="font-display text-xl">AI Explainability</CardTitle>
            <p className="text-sm text-muted-foreground">
              Understanding the factors behind your risk assessment
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((item, index) => {
            const styles = getImpactStyles(item.impact);
            const FactorIcon = iconMap[item.icon] || Activity;
            const ImpactIcon = styles.icon;

            return (
              <div
                key={index}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-4 transition-all fade-in",
                  "hover:shadow-sm"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", styles.bg)}>
                  <FactorIcon className={cn("h-4 w-4", styles.text)} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.factor}</span>
                    <div className={cn("flex items-center gap-1", styles.text)}>
                      <ImpactIcon className="h-3 w-3" />
                      <span className="text-xs capitalize">{item.impact}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
