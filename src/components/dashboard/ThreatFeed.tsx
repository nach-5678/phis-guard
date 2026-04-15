import { motion } from "framer-motion";
import { AlertTriangle, Shield, Eye } from "lucide-react";

const threats = [
  { type: "critical", icon: AlertTriangle, msg: "Credential harvesting attempt detected", time: "2 min ago" },
  { type: "warning", icon: Eye, msg: "Suspicious login from unknown IP", time: "15 min ago" },
  { type: "info", icon: Shield, msg: "Phishing simulation campaign #4 completed", time: "1 hr ago" },
  { type: "critical", icon: AlertTriangle, msg: "Malware payload detected in email attachment", time: "2 hrs ago" },
  { type: "warning", icon: Eye, msg: "User clicked on simulated phishing link", time: "3 hrs ago" },
  { type: "info", icon: Shield, msg: "Security awareness score improved by 12%", time: "5 hrs ago" },
];

const typeStyles = {
  critical: "border-l-danger text-danger",
  warning: "border-l-warning text-warning",
  info: "border-l-primary text-primary",
};

export default function ThreatFeed() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="h-2 w-2 animate-pulse-neon rounded-full bg-primary" />
        <h3 className="font-mono text-sm font-semibold text-foreground">
          Live Threat Feed
        </h3>
      </div>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {threats.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-start gap-3 rounded border-l-2 bg-secondary/50 px-3 py-2.5 ${typeStyles[t.type as keyof typeof typeStyles]}`}
          >
            <t.icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-mono text-xs text-foreground">{t.msg}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{t.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
