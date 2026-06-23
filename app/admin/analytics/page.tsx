"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  monthlyTraffic,
  deviceData,
  weeklyEngagement,
  geoData,
  categoryPerformance,
} from "@/lib/admin/data";

// ─── Types ───────────────────────────────────────────────────────────────────

type DateRange = "7d" | "30d" | "90d" | "1y";

// ─── Metric Card ─────────────────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string;
  change: number;
  icon: string;
}

function MetricCard({ label, value, change, icon }: MetricCardProps) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-slate-500 text-sm font-medium">{label}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-bold text-slate-800">{value}</span>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          {isPositive ? "▲" : "▼"} {Math.abs(change)}%
        </span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5">
        <div
          className={`h-1.5 rounded-full ${isPositive ? "bg-indigo-500" : "bg-red-400"}`}
          style={{ width: `${Math.min(Math.abs(change) * 3, 100)}%` }}
        />
      </div>
    </div>
  );
}

// ─── Custom Tooltips ─────────────────────────────────────────────────────────

const CustomAreaTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 text-sm">
        <p className="font-semibold text-slate-700 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.name}: <span className="font-bold">{p.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 text-sm">
        <p className="font-semibold text-slate-700 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.fill }}>
            {p.name}: <span className="font-bold">{p.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Custom Pie Label ─────────────────────────────────────────────────────────

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({
  cx, cy, midAngle, innerRadius, outerRadius, percent,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.08) return null;
  return (
    <text
      x={x} y={y} fill="white" textAnchor="middle"
      dominantBaseline="central" fontSize={12} fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// ─── Geo Trend Data ───────────────────────────────────────────────────────────

const geoTrends: Record<string, { arrow: string; color: string; value: string }> = {
  "United States": { arrow: "▲", color: "text-emerald-600", value: "+3.2%" },
  "United Kingdom": { arrow: "▲", color: "text-emerald-600", value: "+1.8%" },
  Canada:           { arrow: "▼", color: "text-red-500",     value: "-0.4%" },
  Australia:        { arrow: "▲", color: "text-emerald-600", value: "+2.1%" },
  Germany:          { arrow: "▼", color: "text-red-500",     value: "-1.1%" },
  India:            { arrow: "▲", color: "text-emerald-600", value: "+4.7%" },
  France:           { arrow: "▲", color: "text-emerald-600", value: "+0.9%" },
  Other:            { arrow: "▼", color: "text-red-500",     value: "-2.3%" },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>("30d");

  const ranges: { label: string; value: DateRange }[] = [
    { label: "7d",  value: "7d"  },
    { label: "30d", value: "30d" },
    { label: "90d", value: "90d" },
    { label: "1y",  value: "1y"  },
  ];

  const maxViews = Math.max(...categoryPerformance.map((c) => c.views));

  const rangeLabelMap: Record<DateRange, string> = {
    "7d":  "Last 7 days",
    "30d": "Last 30 days",
    "90d": "Last 90 days",
    "1y":  "Last 12 months",
  };

  return (
    <div className="space-y-6 p-6">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Analytics & Reports</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Insights into traffic, engagement, and content performance.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Date Range Selector */}
          <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            {ranges.map((r) => (
              <button
                key={r.value}
                onClick={() => setDateRange(r.value)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  dateRange === r.value
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          {/* Download button */}
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm transition-colors">
            <span>↓</span>
            Download Report
          </button>
        </div>
      </div>

      {/* ── KPI Metric Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard label="Total Views"     value="4.2M"   change={22.8}  icon="👁"  />
        <MetricCard label="Unique Visitors" value="2.1M"   change={18.4}  icon="👥"  />
        <MetricCard label="Avg. Session"    value="4m 32s" change={8.2}   icon="⏱"  />
        <MetricCard label="Bounce Rate"     value="38.4%"  change={-5.1}  icon="↩"  />
      </div>

      {/* ── Large Area Chart ───────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Traffic Overview</h2>
            <p className="text-slate-500 text-sm">Monthly views & unique users over 12 months</p>
          </div>
          <span className="text-xs bg-indigo-50 text-indigo-600 font-semibold px-3 py-1 rounded-full">
            {rangeLabelMap[dateRange]}
          </span>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={monthlyTraffic} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="gradViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}    />
              </linearGradient>
              <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#0ea5e9" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) =>
                v >= 1000000
                  ? `${(v / 1000000).toFixed(1)}M`
                  : v >= 1000
                  ? `${(v / 1000).toFixed(0)}k`
                  : v
              }
            />
            <Tooltip content={<CustomAreaTooltip />} />
            <Legend wrapperStyle={{ fontSize: "13px", paddingTop: "16px" }} />
            <Area
              type="monotone"
              dataKey="views"
              name="Views"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#gradViews)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="users"
              name="Unique Users"
              stroke="#0ea5e9"
              strokeWidth={2.5}
              fill="url(#gradUsers)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── Pie + Bar Side-by-Side ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Breakdown Donut */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-1">Device Breakdown</h2>
          <p className="text-slate-500 text-sm mb-4">Traffic share by device type</p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-[220px] h-[220px] flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    labelLine={false}
                    label={renderCustomLabel}
                  >
                    {deviceData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Share"]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "13px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-3 flex-1 min-w-0">
              {deviceData.map((d) => (
                <div key={d.name} className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: d.color }}
                  />
                  <span className="text-sm text-slate-600 flex-1">{d.name}</span>
                  <span className="text-sm font-bold text-slate-800">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Engagement Bar */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-1">Weekly Engagement</h2>
          <p className="text-slate-500 text-sm mb-4">Comments, shares & likes by day</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={weeklyEngagement}
              barSize={10}
              margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomBarTooltip />} />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
              <Bar dataKey="comments" name="Comments" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="shares"   name="Shares"   fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              <Bar dataKey="likes"    name="Likes"    fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Geographic Table ───────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-1">Geographic Distribution</h2>
        <p className="text-slate-500 text-sm mb-5">Visitor breakdown by country</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="text-left pb-3 pr-4 font-semibold">Country</th>
                <th className="text-right pb-3 px-4 font-semibold">Visitors</th>
                <th className="text-left pb-3 px-4 font-semibold w-40">Share</th>
                <th className="text-right pb-3 font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {geoData.map((row) => {
                const trend = geoTrends[row.country];
                return (
                  <tr key={row.country} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 pr-4">
                      <span className="mr-2 text-lg">{row.flag}</span>
                      <span className="font-medium text-slate-700">{row.country}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-800">
                      {row.visitors.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                          <div
                            className="bg-indigo-500 h-1.5 rounded-full"
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500 w-8 text-right">{row.percent}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      {trend && (
                        <span className={`text-xs font-semibold ${trend.color}`}>
                          {trend.arrow} {trend.value}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Category Performance Table ─────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-1">Category Performance</h2>
        <p className="text-slate-500 text-sm mb-5">
          Content output and audience engagement per category
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="text-left pb-3 pr-4 font-semibold">Category</th>
                <th className="text-right pb-3 px-4 font-semibold">Articles</th>
                <th className="text-right pb-3 px-4 font-semibold">Views</th>
                <th className="text-right pb-3 px-4 font-semibold">Comments</th>
                <th className="text-left pb-3 pl-4 font-semibold w-48">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {categoryPerformance.map((cat) => {
                const pct = Math.round((cat.views / maxViews) * 100);
                return (
                  <tr key={cat.name} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-slate-800">{cat.name}</span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600">
                      {cat.articles.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-800">
                      {cat.views >= 1000000
                        ? `${(cat.views / 1000000).toFixed(1)}M`
                        : `${(cat.views / 1000).toFixed(0)}k`}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600">
                      {cat.comments.toLocaleString()}
                    </td>
                    <td className="py-3 pl-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-indigo-500 to-violet-500 h-2 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
