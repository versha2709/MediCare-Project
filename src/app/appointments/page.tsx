"use client";
import { useState } from "react";
import Shell, { Topbar } from "@/components/layout/Shell";
import AppointmentForm from "@/components/forms/AppointmentForm";
import { APPOINTMENTS as INIT, Appointment, STATUS_META } from "@/lib/data";

let apptCounter = 210;

export default function AppointmentsPage() {
  const [appts, setAppts] = useState<Appointment[]>(INIT);
  const [dateFilter, setDateFilter] = useState("2026-03-22");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<{
    mode: "add" | "edit";
    initial?: Partial<Appointment>;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleAdd = (values: Omit<Appointment, "id">) => {
    const newA: Appointment = { id: `APT-${apptCounter++}`, ...values };
    setAppts((prev) => [...prev, newA]);
    setDateFilter(values.date);
    setModal(null);
    showToast(`✓ Appointment booked for ${values.patientName}`);
  };

  const handleEdit = (values: Omit<Appointment, "id">) => {
    if (!modal?.initial?.id) return;
    setAppts((prev) =>
      prev.map((a) => (a.id === modal.initial!.id ? { ...a, ...values } : a)),
    );
    setModal(null);
    showToast(`✓ Appointment updated`);
  };

  const handleDelete = (id: string) => {
    const a = appts.find((a) => a.id === id);
    setAppts((prev) => prev.filter((a) => a.id !== id));
    setDeleteId(null);
    showToast(`Appointment for ${a?.patientName} cancelled`);
  };

  const allDates = [...(new Set(appts.map((a) => a.date)) as any)].sort();
  const displayed = appts
    .filter(
      (a) =>
        a.date === dateFilter &&
        (statusFilter === "All" || a.status === statusFilter),
    )
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <Shell>
      <Topbar
        title="Appointments"
        subtitle={`${appts.length} total · ${appts.filter((a) => a.status === "Urgent").length} urgent`}
        actions={
          <button
            className="btn btn-teal text-sm"
            onClick={() => setModal({ mode: "add" })}
          >
            + Schedule
          </button>
        }
      />

      {toast && (
        <div
          className="fixed top-5 right-5 z-50 px-4 py-3 rounded-xl text-sm font-medium shadow-lg slide-in"
          style={{ background: "var(--teal)", color: "#fff" }}
        >
          {toast}
        </div>
      )}

      {modal?.mode === "add" && (
        <AppointmentForm
          mode="add"
          onSubmit={handleAdd}
          onCancel={() => setModal(null)}
        />
      )}
      {modal?.mode === "edit" && (
        <AppointmentForm
          mode="edit"
          initial={modal.initial}
          onSubmit={handleEdit}
          onCancel={() => setModal(null)}
        />
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div
            className="modal slide-in p-6 text-center"
            style={{ maxWidth: 360 }}
          >
            <div className="text-4xl mb-3">🗓️</div>
            <h3
              className="text-lg font-bold mb-2"
              style={{ color: "var(--text)" }}
            >
              Cancel Appointment?
            </h3>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
              Appointment for{" "}
              <strong>
                {appts.find((a) => a.id === deleteId)?.patientName}
              </strong>{" "}
              will be removed.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                className="btn btn-outline"
                onClick={() => setDeleteId(null)}
              >
                Keep it
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(deleteId)}
              >
                Cancel Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-auto p-6 space-y-5">
        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4">
          {(["Confirmed", "Urgent", "Pending", "Completed"] as const).map(
            (s) => {
              const count = appts.filter((a) => a.status === s).length;
              return (
                <button
                  key={s}
                  onClick={() =>
                    setStatusFilter(statusFilter === s ? "All" : s)
                  }
                  className="stat-card flex items-center gap-3 text-left"
                  style={{
                    borderColor:
                      statusFilter === s
                        ? STATUS_META[s]?.dot
                        : "var(--border)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: STATUS_META[s]?.bg }}
                  >
                    {s === "Confirmed"
                      ? "✅"
                      : s === "Urgent"
                        ? "🚨"
                        : s === "Pending"
                          ? "⏳"
                          : "✔️"}
                  </div>
                  <div>
                    <div
                      className="text-xl font-bold"
                      style={{ color: STATUS_META[s]?.color }}
                    >
                      {count}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {s}
                    </div>
                  </div>
                </button>
              );
            },
          )}
        </div>

        {/* Date tabs */}
        <div className="flex gap-2 flex-wrap items-center">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--text-muted)" }}
          >
            Date:
          </span>
          {allDates.map((d) => (
            <button
              key={d}
              onClick={() => setDateFilter(d)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: dateFilter === d ? "var(--teal)" : "var(--surface)",
                color: dateFilter === d ? "#fff" : "var(--text-muted)",
                border: dateFilter === d ? "none" : "1px solid var(--border)",
                boxShadow:
                  dateFilter === d ? "0 2px 8px rgba(13,148,136,0.3)" : "none",
              }}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Appointments timeline */}
        <div className="card overflow-hidden">
          <div
            className="px-5 py-4 border-b flex items-center justify-between"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface2)",
            }}
          >
            <div>
              <span className="font-semibold" style={{ color: "var(--text)" }}>
                Schedule for {dateFilter}
              </span>
              <span
                className="text-xs ml-2"
                style={{ color: "var(--text-muted)" }}
              >
                ({displayed.length} appointments)
              </span>
            </div>
          </div>

          {displayed.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">📅</div>
              <p className="font-medium" style={{ color: "var(--text)" }}>
                No appointments
              </p>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                Schedule one using the button above
              </p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {displayed.map((a, i) => (
                <div
                  key={a.id}
                  className="flex items-start gap-5 px-5 py-4 table-row"
                >
                  {/* Time */}
                  <div className="text-center w-20 shrink-0 pt-0.5">
                    <div
                      className="text-sm font-bold"
                      style={{
                        color:
                          a.status === "Urgent" ? "#dc2626" : "var(--teal)",
                      }}
                    >
                      {a.time}
                    </div>
                    <div
                      className="text-[10px] font-mono mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {a.room}
                    </div>
                  </div>

                  {/* Color bar */}
                  <div
                    className="w-1 rounded-full self-stretch shrink-0 mt-1"
                    style={{
                      background: STATUS_META[a.status]?.dot,
                      minHeight: 40,
                    }}
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <span
                        className="font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {a.patientName}
                      </span>
                      <span
                        className="badge"
                        style={{
                          color: STATUS_META[a.status]?.color,
                          background: STATUS_META[a.status]?.bg,
                        }}
                      >
                        {a.status}
                      </span>
                    </div>
                    <div
                      className="text-sm mt-0.5"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {a.type} · {a.doctor}
                    </div>
                    {a.notes && (
                      <div
                        className="text-xs mt-1.5 italic"
                        style={{ color: "var(--text-muted)" }}
                      >
                        "{a.notes}"
                      </div>
                    )}
                    <div
                      className="text-[10px] font-mono mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {a.id}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setModal({ mode: "edit", initial: a })}
                      className="btn btn-outline text-xs py-1.5 px-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteId(a.id)}
                      className="btn text-xs py-1.5 px-3"
                      style={{
                        background: "#fee2e2",
                        color: "#dc2626",
                        border: "1px solid #fca5a5",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </Shell>
  );
}
