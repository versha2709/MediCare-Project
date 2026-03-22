"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", icon: "🏥", label: "Dashboard" },
  { href: "/patients", icon: "👥", label: "Patients" },
  { href: "/appointments", icon: "📅", label: "Appointments" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sidebar fixed left-0 top-0 h-full w-60 flex flex-col z-40">
      {/* Brand */}
      <div
        className="px-5 py-5 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-base shrink-0"
            style={{
              background: "linear-gradient(135deg, #0d9488, #14b8a6)",
              boxShadow: "0 4px 12px rgba(13,148,136,0.3)",
            }}
          >
            ⚕
          </div>
          <div>
            <div
              className="font-bold text-sm leading-tight"
              style={{ color: "var(--text)" }}
            >
              MediCare Pro
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>
              Clinical Dashboard
            </div>
          </div>
        </div>
      </div>

      {/* Online status */}
      <div className="px-4 py-3">
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: "var(--teal-light)" }}
        >
          <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--teal)" }}
          >
            All systems normal
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <p
          className="text-[10px] font-semibold uppercase tracking-widest px-3 mb-2 mt-1"
          style={{ color: "var(--text-muted)" }}
        >
          Clinical
        </p>
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`nav-link ${path === n.href ? "active" : ""}`}
          >
            <span className="text-base w-5 text-center leading-none">
              {n.icon}
            </span>
            <span>{n.label}</span>
          </Link>
        ))}
      </nav>

      {/* Quick stats */}
      <div
        className="mx-3 mb-3 p-3 rounded-xl"
        style={{
          background: "var(--surface2)",
          border: "1px solid var(--border)",
        }}
      >
        <div
          className="text-xs font-semibold mb-2"
          style={{ color: "var(--text-dim)" }}
        >
          Today at a glance
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["47", "Appointments"],
            ["8", "Critical"],
            ["86", "Beds Free"],
            ["12", "Admitted"],
          ].map(([v, l]) => (
            <div key={l}>
              <div
                className="text-base font-bold"
                style={{ color: "var(--teal)" }}
              >
                {v}
              </div>
              <div
                className="text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User */}
      <div
        className="px-4 py-4 border-t flex items-center gap-3"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ background: "linear-gradient(135deg, #0d9488, #3b82f6)" }}
        >
          VP
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-sm font-semibold truncate"
            style={{ color: "var(--text)" }}
          >
            Dr. Versha P.
          </div>
          <div
            className="text-xs truncate"
            style={{ color: "var(--text-muted)" }}
          >
            Senior Developer
          </div>
        </div>
        <Link
          href="/"
          className="text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          ↩
        </Link>
      </div>
    </aside>
  );
}
