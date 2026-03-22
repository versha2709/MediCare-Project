"use client";
import Sidebar from "./Sidebar";
import { useState } from "react";

interface TopbarProps { title: string; subtitle?: string; actions?: React.ReactNode; }

export function Topbar({ title, subtitle, actions }: TopbarProps) {
  return (
    <header className="topbar flex items-center justify-between px-6 py-4">
      <div>
        <h1 className="text-lg font-bold" style={{ color: "var(--text)" }}>{title}</h1>
        {subtitle && <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          <span style={{ color: "var(--text-muted)" }}>🔍</span>
          <input placeholder="Search..." className="bg-transparent outline-none text-sm w-32" style={{ color: "var(--text)" }} />
        </div>
        <div className="relative">
          <button className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>🔔</button>
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white" />
        </div>
      </div>
    </header>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col" style={{ marginLeft: 240 }}>{children}</div>
    </div>
  );
}
