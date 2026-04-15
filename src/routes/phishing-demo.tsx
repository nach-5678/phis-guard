import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, Lock, Eye, EyeOff, ShieldX, CheckCircle } from "lucide-react";

export const Route = createFileRoute("/phishing-demo")({
  component: PhishingDemoPage,
  head: () => ({
    meta: [
      { title: "Phishing Demo — Phish Guard" },
      { name: "description", content: "Interactive phishing page demonstration for educational purposes." },
    ],
  }),
});

function PhishingDemoPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showWarning, setShowWarning] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-mono text-2xl font-bold text-foreground">
          <span className="text-primary glow-neon-text">$</span> Phishing Demo
          <span className="terminal-cursor" />
        </h1>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Interactive fake login page — for educational purposes only
        </p>
      </motion.div>

      {showWarning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/5 p-4"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 text-warning" />
          <div className="flex-1">
            <p className="font-mono text-sm font-semibold text-warning">Educational Simulation Only</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              This is a controlled phishing demonstration. No data is collected, stored, or transmitted.
              This page exists solely to show how phishing attacks mimic legitimate login pages.
            </p>
          </div>
          <button onClick={() => setShowWarning(false)} className="font-mono text-xs text-muted-foreground hover:text-foreground">
            ✕
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Fake Login Page */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-border bg-card overflow-hidden"
        >
          <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-2">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-danger/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-warning/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-safe/60" />
            </div>
            <div className="flex-1 rounded bg-secondary px-3 py-1">
              <p className="font-mono text-[10px] text-danger">
                🔓 http://secure-login.company-portal.com/auth
              </p>
            </div>
          </div>

          <div className="p-8 flex flex-col items-center">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-4">
                <div className="text-center mb-6">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">Secure Login</h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Your session has expired. Please sign in again.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@company.com"
                    className="w-full rounded-md border border-border bg-input px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-muted-foreground">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-md border border-border bg-input px-3 py-2 pr-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-primary py-2 font-mono text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
                >
                  Sign In
                </button>

                <p className="text-center font-mono text-[10px] text-muted-foreground">
                  Forgot password? <span className="text-primary cursor-pointer">Reset here</span>
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4 py-8"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger/10">
                  <ShieldX className="h-8 w-8 text-danger" />
                </div>
                <h3 className="font-mono text-lg font-bold text-danger">You've Been Phished!</h3>
                <p className="font-mono text-xs text-muted-foreground max-w-xs mx-auto">
                  This was a simulated phishing page. In a real attack, your credentials would now be compromised.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setEmail(""); setPassword(""); }}
                  className="rounded-md border border-primary bg-primary/10 px-4 py-2 font-mono text-xs text-primary transition-all hover:bg-primary/20"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Red Flags Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h2 className="font-mono text-sm font-bold text-foreground flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            Red Flags to Identify
          </h2>

          {[
            { flag: "Suspicious URL", desc: "The URL uses 'http' instead of 'https' and contains a deceptive domain name.", icon: "🔓" },
            { flag: "Urgency Tactics", desc: "'Session expired' creates artificial urgency to bypass rational thinking.", icon: "⏰" },
            { flag: "Generic Greeting", desc: "No personalization — legitimate services address you by name.", icon: "👤" },
            { flag: "Domain Spoofing", desc: "'company-portal.com' mimics a legitimate domain to appear trustworthy.", icon: "🌐" },
            { flag: "No HTTPS Certificate", desc: "Legitimate login pages always use HTTPS with valid SSL certificates.", icon: "🛡️" },
            { flag: "Missing Branding", desc: "Real login pages include company logos, footer links, and consistent styling.", icon: "🎨" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-3"
            >
              <span className="text-lg">{item.icon}</span>
              <div>
                <p className="font-mono text-xs font-semibold text-foreground">{item.flag}</p>
                <p className="font-mono text-[10px] text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}

          <div className="rounded-lg border border-safe/30 bg-safe/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-safe" />
              <p className="font-mono text-xs font-bold text-safe">Prevention Tips</p>
            </div>
            <ul className="space-y-1 font-mono text-[10px] text-muted-foreground">
              <li>• Always verify the URL before entering credentials</li>
              <li>• Look for HTTPS and a valid SSL certificate</li>
              <li>• Enable Multi-Factor Authentication (MFA)</li>
              <li>• When in doubt, navigate directly to the website</li>
              <li>• Report suspicious emails to your IT department</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
