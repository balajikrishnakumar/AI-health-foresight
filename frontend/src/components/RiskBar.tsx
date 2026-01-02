import { cn } from "@/lib/utils";

interface RiskBarProps {
  label: string;
  value: number;
  level: 'low' | 'moderate' | 'high';
  animate?: boolean;
}

export function RiskBar({ label, value, level, animate = true }: RiskBarProps) {
  const getColorClass = () => {
    switch (level) {
      case 'low':
        return 'bg-risk-low';
      case 'moderate':
        return 'bg-risk-moderate';
      case 'high':
        return 'bg-risk-high';
      default:
        return 'bg-primary';
    }
  };

  const getLevelBadge = () => {
    switch (level) {
      case 'low':
        return 'text-success bg-success/10';
      case 'moderate':
        return 'text-warning bg-warning/10';
      case 'high':
        return 'text-destructive bg-destructive/10';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <div className="flex items-center gap-2">
          <span className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
            getLevelBadge()
          )}>
            {level}
          </span>
          <span className="text-sm font-semibold text-foreground">{value}%</span>
        </div>
      </div>
      <div className="risk-bar">
        <div 
          className={cn("risk-bar-fill", getColorClass())}
          style={{ 
            width: animate ? `${value}%` : '0%',
            transition: animate ? 'width 1s ease-out' : 'none'
          }}
        />
      </div>
    </div>
  );
}
