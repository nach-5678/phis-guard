import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BookOpen,
  Mail,
  Lock,
  Wifi,
  Smartphone,
  ChevronRight,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/training")({
  component: TrainingPage,
  head: () => ({
    meta: [
      { title: "Awareness Training — Phish Guard" },
      { name: "description", content: "Learn to identify and prevent phishing and social engineering attacks." },
    ],
  }),
});

const modules = [
  {
    id: 1,
    icon: Mail,
    title: "Identifying Phishing Emails",
    desc: "Learn the telltale signs of phishing emails including suspicious sender addresses, urgent language, and malicious links.",
    tips: [
      "Check the sender's email domain carefully",
      "Hover over links before clicking — verify the URL",
      "Be wary of urgent or threatening language",
      "Look for spelling and grammar mistakes",
      "Never download unexpected attachments",
    ],
    completed: true,
  },
  {
    id: 2,
    icon: Lock,
    title: "Password Security Best Practices",
    desc: "Strong passwords are your first line of defense. Learn how to create and manage secure passwords.",
    tips: [
      "Use unique passwords for every account",
      "Enable Multi-Factor Authentication (MFA) everywhere",
      "Use a password manager to generate and store passwords",
      "Never share passwords via email or chat",
      "Change passwords immediately if a breach is suspected",
    ],
    completed: true,
  },
  {
    id: 3,
    icon: Wifi,
    title: "Safe Browsing & Network Security",
    desc: "Protect yourself while browsing the internet and using public networks.",
    tips: [
      "Always verify HTTPS before entering sensitive data",
      "Avoid using public Wi-Fi for sensitive transactions",
      "Use a VPN when connecting to untrusted networks",
      "Keep your browser and extensions updated",
      "Don't ignore browser security warnings",
    ],
    completed: false,
  },
  {
    id: 4,
    icon: Smartphone,
    title: "Mobile Device Security",
    desc: "Your phone is a target too. Learn how to protect your mobile devices from social engineering.",
    tips: [
      "Be cautious of SMS phishing (smishing) attacks",
      "Only install apps from official app stores",
      "Enable biometric authentication on your device",
      "Keep your device OS and apps updated",
      "Don't click links in unexpected text messages",
    ],
    completed: false,
  },
];

function TrainingPage() {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-mono text-2xl font-bold text-foreground">
          <span className="text-primary glow-neon-text">$</span> Awareness Training
          <span className="terminal-cursor" />
        </h1>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Security awareness modules and countermeasure training
        </p>
      </motion.div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-lg border border-primary/20 bg-primary/5 p-5 glow-neon"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <span className="font-mono text-sm font-semibold text-foreground">Training Progress</span>
          </div>
          <span className="font-mono text-xs text-primary font-bold">2/4 Complete</span>
        </div>
        <div className="h-2 rounded-full bg-secondary">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "50%" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full rounded-full bg-primary"
          />
        </div>
      </motion.div>

      {/* Modules */}
      <div className="space-y-3">
        {modules.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-lg border bg-card overflow-hidden transition-all ${
              expanded === m.id ? "border-primary/30" : "border-border"
            }`}
          >
            <button
              onClick={() => setExpanded(expanded === m.id ? null : m.id)}
              className="flex w-full items-center gap-4 p-5 text-left"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                m.completed ? "bg-primary/10" : "bg-secondary"
              }`}>
                <m.icon className={`h-5 w-5 ${m.completed ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-mono text-sm font-semibold text-foreground">{m.title}</h3>
                  {m.completed && <CheckCircle className="h-3.5 w-3.5 text-primary" />}
                </div>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5">{m.desc}</p>
              </div>
              <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                expanded === m.id ? "rotate-90" : ""
              }`} />
            </button>

            {expanded === m.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="border-t border-border px-5 pb-5 pt-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  <span className="font-mono text-xs font-semibold text-primary">Key Takeaways</span>
                </div>
                <div className="space-y-2">
                  {m.tips.map((tip, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.05 }}
                      className="flex items-start gap-2 rounded bg-secondary/50 p-2.5"
                    >
                      <div className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <p className="font-mono text-[11px] text-foreground">{tip}</p>
                    </motion.div>
                  ))}
                </div>

                {!m.completed && (
                  <button className="mt-4 w-full rounded-md bg-primary py-2 font-mono text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 glow-neon">
                    Mark as Complete
                  </button>
                )}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
