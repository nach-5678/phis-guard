import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Eye, Copy, AlertTriangle, Clock, ExternalLink } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/templates")({
  component: TemplatesPage,
  head: () => ({
    meta: [
      { title: "Email Templates — Phish Guard" },
      { name: "description", content: "Browse and create phishing email templates for awareness simulations." },
    ],
  }),
});

const templates = [
  {
    id: 1,
    name: "Password Reset Request",
    category: "Credential Harvesting",
    risk: "high",
    subject: "Urgent: Your password will expire in 24 hours",
    sender: "security@company-secure.com",
    preview: "Dear User, Your account password is set to expire. Please click the link below to reset your password immediately to avoid losing access to your account...",
    clickRate: "42%",
  },
  {
    id: 2,
    name: "IT Support Ticket",
    category: "Impersonation",
    risk: "medium",
    subject: "RE: Your IT Support Ticket #4821",
    sender: "helpdesk@it-support-desk.com",
    preview: "Hi, Your IT support ticket has been resolved. Please verify the solution by logging into the support portal using the link below...",
    clickRate: "28%",
  },
  {
    id: 3,
    name: "Invoice Payment Due",
    category: "Business Email Compromise",
    risk: "high",
    subject: "Invoice #INV-2026-0234 — Payment Overdue",
    sender: "billing@vendor-payments.net",
    preview: "Please find attached the overdue invoice. Kindly process the payment within 48 hours to avoid service interruption. Click here to view and pay...",
    clickRate: "38%",
  },
  {
    id: 4,
    name: "Shared Document",
    category: "Malware Delivery",
    risk: "medium",
    subject: "John shared a document with you",
    sender: "notifications@docs-sharing.com",
    preview: "John Doe has shared a document with you: Q4_Financial_Report.xlsx. Click here to view and download the document...",
    clickRate: "31%",
  },
  {
    id: 5,
    name: "Delivery Notification",
    category: "Smishing/Phishing",
    risk: "low",
    subject: "Your package is ready for pickup",
    sender: "tracking@delivery-updates.com",
    preview: "Your package #PKG-9283 is ready for pickup at the nearest facility. Click the link to schedule your delivery preference...",
    clickRate: "19%",
  },
];

const riskColors = {
  high: "bg-danger/10 text-danger border-danger/30",
  medium: "bg-warning/10 text-warning border-warning/30",
  low: "bg-primary/10 text-primary border-primary/30",
};

function TemplatesPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const active = templates.find((t) => t.id === selected);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-mono text-2xl font-bold text-foreground">
          <span className="text-primary glow-neon-text">$</span> Email Templates
          <span className="terminal-cursor" />
        </h1>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Pre-built phishing templates for simulation campaigns
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {templates.map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(t.id)}
              className={`w-full text-left rounded-lg border p-4 transition-all ${
                selected === t.id
                  ? "border-primary/50 bg-primary/5 glow-neon"
                  : "border-border bg-card hover:border-primary/20"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-secondary">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-mono text-sm font-semibold text-foreground">{t.name}</h3>
                    <p className="font-mono text-[10px] text-muted-foreground">{t.subject}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${riskColors[t.risk as keyof typeof riskColors]}`}>
                    {t.risk.toUpperCase()}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{t.clickRate}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="lg:col-span-1">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="sticky top-6 rounded-lg border border-border bg-card p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold text-primary">{active.name}</h3>
                <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${riskColors[active.risk as keyof typeof riskColors]}`}>
                  {active.risk.toUpperCase()} RISK
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3 w-3" />
                  <span>From: {active.sender}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <AlertTriangle className="h-3 w-3" />
                  <span>Category: {active.category}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>Avg Click Rate: {active.clickRate}</span>
                </div>
              </div>

              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="font-mono text-[11px] font-medium text-foreground mb-1">Subject:</p>
                <p className="font-mono text-[11px] text-muted-foreground">{active.subject}</p>
              </div>

              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="font-mono text-[11px] font-medium text-foreground mb-1">Preview:</p>
                <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">{active.preview}</p>
              </div>

              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary py-2 font-mono text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 glow-neon">
                  <ExternalLink className="h-3 w-3" />
                  Use Template
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-2 font-mono text-xs text-foreground transition-all hover:bg-accent">
                  <Copy className="h-3 w-3" />
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-2 font-mono text-xs text-foreground transition-all hover:bg-accent">
                  <Eye className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border">
              <p className="font-mono text-xs text-muted-foreground">Select a template to preview</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
