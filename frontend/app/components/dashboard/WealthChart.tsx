"use client";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import type { WealthProjection } from "@/app/types";
import { formatCurrency } from "@/lib/utils";

interface Props {
  data: WealthProjection[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card p-3 text-xs">
        <div className="text-slate-400 mb-2 font-bold">{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} className="flex justify-between gap-4">
            <span style={{ color: p.color }}>{p.name}</span>
            <span className="font-bold text-white">{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function WealthChart({ data }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="currentGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4EF2C2" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4EF2C2" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="optimizedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="potentialGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(78,242,194,0.06)" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: "#4a5568" }}
            interval={5}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#4a5568" }}
            tickFormatter={(v) => formatCurrency(v)}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
            formatter={(v) => <span style={{ color: "#9ca3af" }}>{v}</span>}
          />
          <Area type="monotone" dataKey="current" name="Current Path" stroke="#4EF2C2" strokeWidth={2} fill="url(#currentGrad)" />
          <Area type="monotone" dataKey="optimized" name="Optimized" stroke="#00d4ff" strokeWidth={2} fill="url(#optimizedGrad)" />
          <Area type="monotone" dataKey="potential" name="Full Potential" stroke="#f59e0b" strokeWidth={2} fill="url(#potentialGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
