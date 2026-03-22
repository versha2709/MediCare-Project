"use client";
import Shell, { Topbar } from "@/components/layout/Shell";
import { PATIENTS, APPOINTMENTS, TREND_DATA, STATUS_META } from "@/lib/data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Link from "next/link";

export default function DashboardPage() {
  const critical = PATIENTS.filter(p => p.status === "Critical").length;
  const today = APPOINTMENTS.filter(a => a.date === "2026-03-22");
  const urgent = today.filter(a => a.status === "Urgent").length;

  return (
    <Shell>
      <Topbar title="Clinical Dashboard" subtitle="Friday, March 20, 2026 — Welcome back, Dr. Versha" />
      <main className="flex-1 overflow-auto p-6 space-y-6">

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 fade-up">
          {[
            { label: "Total Patients", value: PATIENTS.length, sub: "8 admitted this week", color: "var(--teal)", bg: "var(--teal-light)", icon: "👥" },
            { label: "Critical Cases", value: critical, sub: "Needs immediate review", color: "#dc2626", bg: "#fee2e2", icon: "🚨" },
            { label: "Today Appointments", value: today.length, sub: `${urgent} urgent`, color: "#2563eb", bg: "#dbeafe", icon: "📅" },
            { label: "Beds Available", value: 86, sub: "out of 120 total", color: "#7c3aed", bg: "#ede9fe", icon: "🛏️" },
          ].map((s, i) => (
            <div key={i} className="stat-card flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ background: s.bg }}>{s.icon}</div>
              <div>
                <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>{s.label}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5 fade-up">
          {/* Trend chart */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold" style={{ color: "var(--text)" }}>Patient Admissions & Discharges</h3>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Last 6 months</p>
              </div>
              <span className="badge text-xs" style={{ color: "var(--teal)", background: "var(--teal-light)" }}>Monthly</span>
            </div>
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={TREND_DATA}>
                <defs>
                  <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 12 }} />
                <Area type="monotone" dataKey="admitted" stroke="#0d9488" strokeWidth={2} fill="url(#ga)" name="Admitted" />
                <Area type="monotone" dataKey="discharged" stroke="#3b82f6" strokeWidth={2} fill="url(#gb)" name="Discharged" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Ward status */}
          <div className="card p-5">
            <h3 className="font-semibold mb-4" style={{ color: "var(--text)" }}>Patient Status Breakdown</h3>
            <div className="space-y-3">
              {(["Stable","Critical","Monitoring","Recovering"] as const).map(s => {
                const count = PATIENTS.filter(p => p.status === s).length;
                const pct = Math.round((count / PATIENTS.length) * 100);
                return (
                  <div key={s}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: STATUS_META[s].dot }} />
                        <span className="text-sm font-medium" style={{ color: "var(--text-dim)" }}>{s}</span>
                      </div>
                      <span className="text-sm font-bold" style={{ color: "var(--text)" }}>{count}</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: "var(--surface2)" }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: STATUS_META[s].dot }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
              <Link href="/patients" className="btn btn-teal w-full text-sm justify-center">
                View All Patients →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid lg:grid-cols-2 gap-5 fade-up">
          {/* Today's schedule */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-semibold" style={{ color: "var(--text)" }}>Today's Appointments</h3>
              <Link href="/appointments" className="text-xs font-semibold" style={{ color: "var(--teal)" }}>View all →</Link>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {today.slice(0, 5).map((a, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3">
                  <div className="text-center w-16 shrink-0">
                    <div className="text-xs font-bold" style={{ color: a.status === "Urgent" ? "#dc2626" : "var(--teal)" }}>{a.time}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{a.room}</div>
                  </div>
                  <div className="w-px h-8 shrink-0" style={{ background: a.status === "Urgent" ? "#fca5a5" : "var(--border)" }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate" style={{ color: "var(--text)" }}>{a.patientName}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{a.type} · {a.doctor}</div>
                  </div>
                  <span className="badge shrink-0" style={{ color: STATUS_META[a.status]?.color, background: STATUS_META[a.status]?.bg }}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent patients */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-semibold" style={{ color: "var(--text)" }}>Recently Admitted</h3>
              <Link href="/patients" className="text-xs font-semibold" style={{ color: "var(--teal)" }}>Manage →</Link>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {[...PATIENTS].sort((a,b) => b.admitted.localeCompare(a.admitted)).slice(0,5).map((p, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg, #0d9488, #14b8a6)" }}>{p.id.slice(-2)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate" style={{ color: "var(--text)" }}>{p.name}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{p.condition} · {p.ward}</div>
                  </div>
                  <span className="badge" style={{ color: STATUS_META[p.status]?.color, background: STATUS_META[p.status]?.bg }}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </Shell>
  );
}
