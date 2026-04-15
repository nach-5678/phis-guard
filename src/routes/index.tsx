import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import StatCard from "../components/dashboard/StatCard";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import AttackChart from "../components/dashboard/AttackChart";
import {
  Users,
  Mail,
  MousePointerClick,
  ShieldAlert,
  TrendingUp,
  Target,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Phish Guard — Phishing Awareness Simulation Platform" },
      { name: "description", content: "Simulate phishing attacks, track user awareness, and train your team against social engineering threats." },
    ],
  }),
});

function Dashboard() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-between"
      >
        <div>
          <h1 className="font-mono text-2xl font-bold text-foreground">
            <span className="text-primary glow-neon-text">$</span> Dashboard
            <span className="terminal-cursor" />
          </h1>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            Real-time phishing simulation monitoring
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-1.5">
          <div className="h-1.5 w-1.5 animate-pulse-neon rounded-full bg-primary" />
          <span className="font-mono text-[10px] text-primary">MONITORING</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Targets" value={248} change="+12%" variant="neon" />
        <StatCard icon={Mail} label="Emails Sent" value={1_024} change="+8%" />
        <StatCard icon={MousePointerClick} label="Click Rate" value="34.2%" variant="danger" />
        <StatCard icon={ShieldAlert} label="Reported" value="18.7%" variant="warning" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AttackChart />
        <ThreatFeed />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border border-border bg-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 text-primary" />
            <h3 className="font-mono text-sm font-semibold text-foreground">Active Campaigns</h3>
          </div>
          <p className="font-mono text-3xl font-bold text-primary glow-neon-text">3</p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">2 pending review</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-lg border border-border bg-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-safe" />
            <h3 className="font-mono text-sm font-semibold text-foreground">Awareness Score</h3>
          </div>
          <p className="font-mono text-3xl font-bold text-safe">72%</p>
          <div className="mt-2 h-1.5 rounded-full bg-secondary">
            <div className="h-full w-[72%] rounded-full bg-safe" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-lg border border-danger/20 bg-danger/5 p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="h-4 w-4 text-danger" />
            <h3 className="font-mono text-sm font-semibold text-foreground">High Risk Users</h3>
          </div>
          <p className="font-mono text-3xl font-bold text-danger">17</p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">Require immediate training</p>
        </motion.div>
      </div>
    </div>
  );
}
