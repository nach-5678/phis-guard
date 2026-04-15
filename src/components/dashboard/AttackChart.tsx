import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "Phishing", value: 42 },
  { name: "Spear", value: 28 },
  { name: "Whaling", value: 12 },
  { name: "Vishing", value: 18 },
  { name: "Smishing", value: 22 },
  { name: "Clone", value: 15 },
];

const COLORS = [
  "oklch(0.85 0.25 145)",
  "oklch(0.75 0.22 145)",
  "oklch(0.65 0.19 145)",
  "oklch(0.55 0.16 145)",
  "oklch(0.45 0.13 145)",
  "oklch(0.35 0.1 145)",
];

export default function AttackChart() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h3 className="mb-4 font-mono text-sm font-semibold text-foreground">
        Attack Vector Distribution
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barCategoryGap="20%">
          <XAxis
            dataKey="name"
            tick={{ fill: "oklch(0.6 0.02 250)", fontSize: 10, fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "oklch(0.6 0.02 250)", fontSize: 10, fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
          />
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
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
