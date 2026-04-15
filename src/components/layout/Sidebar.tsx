import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Mail,
  Globe,
  Target,
  ShieldCheck,
  Bug,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/templates", icon: Mail, label: "Email Templates" },
  { to: "/phishing-demo", icon: Globe, label: "Phishing Demo" },
  { to: "/campaigns", icon: Target, label: "Campaigns" },
  { to: "/training", icon: ShieldCheck, label: "Awareness Training" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-3 border-b border-border px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 glow-neon">
          <Bug className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-mono text-sm font-bold tracking-wider text-primary glow-neon-text">
            PhishGuard
          </h1>
          <p className="font-mono text-[10px] text-muted-foreground">
            Simulation Platform
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);

          return (
            <Link key={item.to} to={item.to}>
              <motion.div
                className={`group relative flex items-center gap-3 rounded-md px-3 py-2.5 font-mono text-sm transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.15 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-primary glow-neon"
                  />
                )}
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="text-xs font-medium tracking-wide">
                  {item.label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-md bg-primary/5 p-3 font-mono">
          <p className="text-[10px] text-primary animate-pulse-neon">
            ● SYSTEM ACTIVE
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Threat Level: <span className="text-warning">MODERATE</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
