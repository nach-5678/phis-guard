import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Target, CheckCircle, XCircle, AlertTriangle, Clock, Users } from "lucide-react";

export const Route = createFileRoute("/campaigns")({
  component: CampaignsPage,
  head: () => ({
    meta: [
      { title: "Campaigns — Phish Guard" },
      { name: "description", content: "Track and manage phishing simulation campaigns." },
    ],
  }),
});

const campaigns = [
  {
    id: 1,
    name: "Q1 Password Reset Campaign",
    status: "completed",
    targets: 85,
    sent: 85,
    opened: 72,
    clicked: 34,
    reported: 18,
    date: "Jan 15, 2026",
  },
  {
    id: 2,
    name: "Invoice Scam Awareness",
    status: "completed",
    targets: 120,
    sent: 120,
    opened: 98,
    clicked: 45,
    reported: 22,
    date: "Feb 01, 2026",
  },
  {
    id: 3,
    name: "Shared Document Phishing",
    status: "active",
    targets: 65,
    sent: 65,
    opened: 41,
    clicked: 15,
    reported: 8,
    date: "Mar 10, 2026",
  },
  {
    id: 4,
    name: "CEO Impersonation Test",
    status: "scheduled",
    targets: 50,
    sent: 0,
    opened: 0,
    clicked: 0,
    reported: 0,
    date: "Apr 20, 2026",
  },
];

const statusStyles = {
  completed: "bg-primary/10 text-primary border-primary/30",
  active: "bg-safe/10 text-safe border-safe/30 animate-pulse-neon",
  scheduled: "bg-muted text-muted-foreground border-border",
};

const overallData = [
  { name: "Clicked", value: 94, color: "oklch(0.65 0.25 25)" },
  { name: "Reported", value: 48, color: "oklch(0.8 0.18 85)" },
  { name: "Ignored", value: 117, color: "oklch(0.85 0.25 145)" },
];

function CampaignsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-mono text-2xl font-bold text-foreground">
          <span className="text-primary glow-neon-text">$</span> Campaigns
          <span className="terminal-cursor" />
        </h1>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Manage and track phishing simulation campaigns
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {campaigns.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary">
                    <Target className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-foreground">{c.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="font-mono text-[10px] text-muted-foreground">{c.date}</span>
                    </div>
                  </div>
                </div>
                <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${statusStyles[c.status as keyof typeof statusStyles]}`}>
                  {c.status.toUpperCase()}
                </span>
              </div>

              {c.status !== "scheduled" && (
                <div className="grid grid-cols-4 gap-3">
                  <div className="rounded bg-secondary/50 p-2 text-center">
                    <Users className="mx-auto h-3 w-3 text-muted-foreground" />
                    <p className="font-mono text-sm font-bold text-foreground mt-1">{c.opened}</p>
                    <p className="font-mono text-[9px] text-muted-foreground">Opened</p>
                  </div>
                  <div className="rounded bg-danger/5 p-2 text-center">
                    <XCircle className="mx-auto h-3 w-3 text-danger" />
                    <p className="font-mono text-sm font-bold text-danger mt-1">{c.clicked}</p>
                    <p className="font-mono text-[9px] text-muted-foreground">Clicked</p>
                  </div>
                  <div className="rounded bg-warning/5 p-2 text-center">
                    <AlertTriangle className="mx-auto h-3 w-3 text-warning" />
                    <p className="font-mono text-sm font-bold text-warning mt-1">{c.reported}</p>
                    <p className="font-mono text-[9px] text-muted-foreground">Reported</p>
                  </div>
                  <div className="rounded bg-safe/5 p-2 text-center">
                    <CheckCircle className="mx-auto h-3 w-3 text-safe" />
                    <p className="font-mono text-sm font-bold text-safe mt-1">
                      {c.targets - c.clicked}
                    </p>
                    <p className="font-mono text-[9px] text-muted-foreground">Safe</p>
                  </div>
                </div>
              )}

              {c.status !== "scheduled" && (
                <div className="mt-3">
                  <div className="flex justify-between font-mono text-[9px] text-muted-foreground mb-1">
                    <span>Click Rate</span>
                    <span>{((c.clicked / c.targets) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-danger transition-all"
                      style={{ width: `${(c.clicked / c.targets) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-lg border border-border bg-card p-5"
          >
            <h3 className="font-mono text-sm font-semibold text-foreground mb-4">
              Overall Results
            </h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={overallData}
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {overallData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.02 260)",
                    border: "1px solid oklch(0.28 0.02 260)",
                    borderRadius: 6,
                    fontFamily: "monospace",
                    fontSize: 11,
                    color: "oklch(0.92 0.01 250)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {overallData.map((d) => (
                <div key={d.name} className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="text-foreground font-semibold">{d.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="rounded-lg border border-primary/20 bg-primary/5 p-5 glow-neon"
          >
            <h3 className="font-mono text-sm font-bold text-primary mb-2">Quick Stats</h3>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Emails Sent</span>
                <span className="text-foreground font-bold">270</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Open Rate</span>
                <span className="text-foreground font-bold">78.1%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Click Rate</span>
                <span className="text-danger font-bold">34.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Report Rate</span>
                <span className="text-warning font-bold">17.8%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
