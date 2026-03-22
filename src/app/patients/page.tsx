"use client";
import { useState } from "react";
import Shell, { Topbar } from "@/components/layout/Shell";
import PatientForm from "@/components/forms/PatientForm";
import { PATIENTS as INIT, Patient, STATUS_META } from "@/lib/data";

let counter = 1009;

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(INIT);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Patient | null>(INIT[0] ?? null);
  const [modal, setModal] = useState<{
    mode: "add" | "edit";
    initial?: Partial<Patient>;
  } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filtered = patients.filter(
    (p) =>
      (filter === "All" || p.status === filter) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.condition.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase())),
  );

  const handleAdd = (values: Omit<Patient, "id">) => {
    const newP: Patient = { id: `P-${counter++}`, ...values };
    setPatients((prev) => [newP, ...prev]);
    setSelected(newP);
    setModal(null);
    showToast(`✓ ${values.name} registered successfully`);
  };

  const handleEdit = (values: Omit<Patient, "id">) => {
    if (!modal?.initial?.id) return;
    setPatients((prev) =>
      prev.map((p) => (p.id === modal.initial!.id ? { ...p, ...values } : p)),
    );
    setSelected((prev) => {
      if (!prev || prev.id !== modal.initial!.id) return prev;
      return { ...prev, ...values };
    });
    setModal(null);
    showToast(`✓ ${values.name} updated successfully`);
  };

  const handleDelete = (id: string) => {
    const p = patients.find((p) => p.id === id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
    if (selected?.id === id) setSelected(patients[0] ?? null);
    setDeleteConfirm(null);
    showToast(`${p?.name} has been removed`);
  };

  return (
    <Shell>
      <Topbar
        title="Patients"
        subtitle={`${patients.length} total · ${patients.filter((p) => p.status === "Critical").length} critical`}
        actions={
          <button
            className="btn btn-teal text-sm"
            onClick={() => setModal({ mode: "add" })}
          >
            + Add Patient
          </button>
        }
      />

      {/* Toast */}
      {toast && (
        <div
          className="fixed top-5 right-5 z-50 px-4 py-3 rounded-xl text-sm font-medium shadow-lg slide-in"
          style={{ background: "var(--teal)", color: "#fff" }}
        >
          {toast}
        </div>
      )}

      {/* Forms */}
      {modal?.mode === "add" && (
        <PatientForm
          mode="add"
          onSubmit={handleAdd}
          onCancel={() => setModal(null)}
        />
      )}
      {modal?.mode === "edit" && (
        <PatientForm
          mode="edit"
          initial={modal.initial}
          onSubmit={handleEdit}
          onCancel={() => setModal(null)}
        />
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div
            className="modal slide-in p-6 text-center"
            style={{ maxWidth: 380 }}
          >
            <div className="text-4xl mb-3">⚠️</div>
            <h3
              className="text-lg font-bold mb-2"
              style={{ color: "var(--text)" }}
            >
              Remove Patient?
            </h3>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
              This will permanently delete{" "}
              <strong>
                {patients.find((p) => p.id === deleteConfirm)?.name}
              </strong>{" "}
              from the system.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                className="btn btn-outline"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(deleteConfirm)}
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-auto p-6">
        <div className="flex gap-5 h-full">
          {/* Table side */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* Filter bar */}
            <div className="flex flex-wrap gap-3 items-center">
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl flex-1 min-w-[200px]"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>🔍</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, condition, ID..."
                  className="bg-transparent outline-none text-sm flex-1"
                  style={{ color: "var(--text)" }}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    style={{ color: "var(--text-muted)", fontSize: 12 }}
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {["All", "Stable", "Critical", "Monitoring", "Recovering"].map(
                  (f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      style={{
                        background:
                          filter === f
                            ? (STATUS_META[f]?.bg ?? "var(--teal-light)")
                            : "var(--surface)",
                        color:
                          filter === f
                            ? (STATUS_META[f]?.color ?? "var(--teal)")
                            : "var(--text-muted)",
                        border: `1px solid ${
                          filter === f
                            ? (STATUS_META[f]?.dot
                                ? `${STATUS_META[f].dot}60`
                                : "var(--teal)")
                            : "var(--border)"
                        }`,
                      }}
                    >
                      {f} {filter === f && `(${filtered.length})`}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr
                      style={{
                        background: "var(--surface2)",
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      {[
                        "Patient",
                        "ID",
                        "Condition",
                        "Ward",
                        "Doctor",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr
                        key={p.id}
                        onClick={() => setSelected(p)}
                        className="table-row cursor-pointer"
                        style={{
                          background:
                            selected?.id === p.id
                              ? "var(--teal-light)"
                              : "transparent",
                        }}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                              style={{
                                background: `linear-gradient(135deg, #0d9488, #14b8a6)`,
                              }}
                            >
                              {p.name
                                .split(" ")
                                .map((w) => w[0])
                                .join("")
                                .slice(0, 2)}
                            </div>
                            <div>
                              <div
                                className="text-sm font-semibold"
                                style={{ color: "var(--text)" }}
                              >
                                {p.name}
                              </div>
                              <div
                                className="text-xs"
                                style={{ color: "var(--text-muted)" }}
                              >
                                Age {p.age} · {p.gender}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td
                          className="px-4 py-3 text-xs font-mono font-medium"
                          style={{ color: "var(--teal)" }}
                        >
                          {p.id}
                        </td>
                        <td
                          className="px-4 py-3 text-xs"
                          style={{ color: "var(--text-dim)" }}
                        >
                          {p.condition}
                        </td>
                        <td
                          className="px-4 py-3 text-xs"
                          style={{ color: "var(--text-dim)" }}
                        >
                          {p.ward}
                        </td>
                        <td
                          className="px-4 py-3 text-xs"
                          style={{ color: "var(--text-dim)" }}
                        >
                          {p.doctor}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="badge"
                            style={{
                              color: STATUS_META[p.status]?.color,
                              background: STATUS_META[p.status]?.bg,
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ background: STATUS_META[p.status]?.dot }}
                            />
                            {p.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setModal({ mode: "edit", initial: p });
                              }}
                              className="btn btn-outline text-xs py-1 px-3"
                            >
                              Edit
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirm(p.id);
                              }}
                              className="btn text-xs py-1 px-3"
                              style={{
                                background: "#fee2e2",
                                color: "#dc2626",
                                border: "1px solid #fca5a5",
                              }}
                            >
                              Del
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-3xl mb-2">🔍</div>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      No patients match your search
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="w-72 shrink-0 space-y-4">
              <div className="card p-5">
                <div
                  className="text-center pb-4 mb-4 border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-3"
                    style={{
                      background: "linear-gradient(135deg, #0d9488, #14b8a6)",
                      boxShadow: "0 4px 15px rgba(13,148,136,0.3)",
                    }}
                  >
                    {selected.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div className="font-bold" style={{ color: "var(--text)" }}>
                    {selected.name}
                  </div>
                  <div
                    className="text-xs mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {selected.id} · {selected.doctor}
                  </div>
                  <span
                    className="badge mt-2 inline-flex items-center gap-1.5"
                    style={{
                      color: STATUS_META[selected.status]?.color,
                      background: STATUS_META[selected.status]?.bg,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: STATUS_META[selected.status]?.dot }}
                    />
                    {selected.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    ["Condition", selected.condition],
                    ["Ward", selected.ward],
                    ["Blood Group", selected.blood],
                    ["Phone", selected.phone],
                    ["City", selected.city],
                    ["Admitted", selected.admitted],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between py-1.5 border-b"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span style={{ color: "var(--text-muted)" }}>{k}</span>
                      <span
                        className="font-medium"
                        style={{ color: "var(--text)" }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Vitals */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    ["🩺", "BP", selected.bp, "mmHg", "#0891b2"],
                    ["❤️", "HR", selected.hr, "bpm", "#dc2626"],
                    ["🌡️", "Temp", selected.temp, "°F", "#d97706"],
                    ["💧", "SpO2", selected.spo2, "%", "#059669"],
                  ].map(([icon, label, val, unit, color]) => (
                    <div
                      key={label as string}
                      className="p-2.5 rounded-xl"
                      style={{ background: "var(--surface2)" }}
                    >
                      <div className="text-sm">{icon}</div>
                      <div
                        className="font-bold text-sm mt-1"
                        style={{ color: color as string }}
                      >
                        {val}
                      </div>
                      <div
                        className="text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {label} · {unit}
                      </div>
                    </div>
                  ))}
                </div>

                {selected.notes && (
                  <div
                    className="mt-4 p-3 rounded-xl text-xs leading-relaxed"
                    style={{
                      background: "var(--amber-light)",
                      color: "#92400e",
                      border: "1px solid #fcd34d",
                    }}
                  >
                    📝 {selected.notes}
                  </div>
                )}

                <button
                  className="btn btn-teal w-full mt-4 text-sm justify-center"
                  onClick={() => setModal({ mode: "edit", initial: selected })}
                >
                  ✏️ Edit Patient
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </Shell>
  );
}
