import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  variant?: "default" | "neon" | "danger" | "warning";
}

const variantStyles = {
  default: "border-border bg-card",
  neon: "border-primary/30 bg-primary/5 glow-neon",
  danger: "border-danger/30 bg-danger/5 glow-danger",
  warning: "border-warning/30 bg-warning/5",
};

const iconVariant = {
  default: "text-muted-foreground",
  neon: "text-primary",
  danger: "text-danger",
  warning: "text-warning",
};

export default function StatCard({
  icon: Icon,
  label,
  value,
  change,
  variant = "default",
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border p-5 ${variantStyles[variant]}`}
    >
      <div className="flex items-center justify-between">
        <Icon className={`h-5 w-5 ${iconVariant[variant]}`} />
        {change && (
          <span className="font-mono text-[10px] text-primary">{change}</span>
        )}
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-foreground">
        {value}
      </p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">{label}</p>
    </motion.div>
  );
}
