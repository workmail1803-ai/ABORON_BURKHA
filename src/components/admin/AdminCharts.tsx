"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { formatTaka, formatTakaCompact } from "@/lib/format";

export interface RevenuePoint {
  day: string;
  revenue: number;
  orders: number;
}
export interface GatewaySlice {
  name: string;
  value: number;
  color: string;
}

export function RevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A1A2B" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#5A1A2B" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: "#8a8079" }}
        />
        <YAxis
          tickFormatter={(v) => formatTakaCompact(v)}
          tickLine={false}
          axisLine={false}
          width={56}
          tick={{ fontSize: 11, fill: "#8a8079" }}
        />
        <Tooltip
          cursor={{ stroke: "#C9A24B", strokeWidth: 1 }}
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #EDE4D6",
            fontSize: 12,
            boxShadow: "0 10px 40px -12px rgba(58,15,28,0.28)",
          }}
          formatter={(value: number, name) =>
            name === "revenue"
              ? [formatTaka(value), "Revenue"]
              : [value, "Orders"]
          }
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#5A1A2B"
          strokeWidth={2.5}
          fill="url(#rev)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function GatewayDonut({ data }: { data: GatewaySlice[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex items-center gap-4">
      <ResponsiveContainer width={150} height={150}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #EDE4D6", fontSize: 12 }}
            formatter={(value: number) => formatTaka(value)}
          />
        </PieChart>
      </ResponsiveContainer>
      <ul className="flex-1 space-y-2">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
              {d.name}
            </span>
            <span className="font-medium text-charcoal/70">
              {total ? Math.round((d.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
