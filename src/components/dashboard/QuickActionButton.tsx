import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: "default" | "accent" | "warning";
}

export const QuickActionButton = ({ label, icon: Icon, onClick, variant = "default" }: QuickActionButtonProps) => {
  const variantStyles = {
    default: "bg-gradient-ocean hover:opacity-90 text-primary-foreground border-primary/20",
    accent: "bg-gradient-teal hover:opacity-90 text-accent-foreground border-accent/20",
    warning: "bg-warning hover:bg-warning/90 text-warning-foreground border-warning/20",
  };

  return (
    <Button
      onClick={onClick}
      className={cn(
        "h-auto py-6 flex-col gap-3 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-2",
        variantStyles[variant]
      )}
      size="lg"
    >
      <Icon className="h-8 w-8" />
      <span className="font-semibold">{label}</span>
    </Button>
  );
};
