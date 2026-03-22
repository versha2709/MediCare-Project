"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Appointment, DOCTORS, APPT_TYPES } from "@/lib/data";

const schema = Yup.object({
  patientName: Yup.string().min(2).required("Patient name is required"),
  doctor:      Yup.string().required("Doctor is required"),
  type:        Yup.string().required("Appointment type is required"),
  date:        Yup.string().required("Date is required"),
  time:        Yup.string().required("Time is required"),
  room:        Yup.string().required("Room is required"),
  status:      Yup.string().required("Status is required"),
  notes:       Yup.string(),
});

interface Props {
  initial?: Partial<Appointment>;
  onSubmit: (values: Omit<Appointment, "id">) => void;
  onCancel: () => void;
  mode: "add" | "edit";
}

export default function AppointmentForm({ initial, onSubmit, onCancel, mode }: Props) {
  const formik = useFormik<Omit<Appointment, "id">>({
    initialValues: {
      patientName: initial?.patientName ?? "",
      doctor: initial?.doctor ?? "",
      type: initial?.type ?? "",
      date: initial?.date ?? new Date().toISOString().split("T")[0],
      time: initial?.time ?? "09:00 AM",
      room: initial?.room ?? "",
      status: initial?.status ?? "Pending",
      notes: initial?.notes ?? "",
    },
    validationSchema: schema,
    onSubmit,
  });

  const inp = (id: keyof Omit<Appointment,"id">) => ({
    ...formik.getFieldProps(id),
    className: `form-input ${formik.touched[id] && formik.errors[id] ? "error" : ""}`,
  });

  const err = (id: keyof Omit<Appointment,"id">) =>
    formik.touched[id] && formik.errors[id]
      ? <p className="form-error">⚠ {formik.errors[id] as string}</p>
      : null;

  const TIMES = ["08:00 AM","08:30 AM","09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
    "12:00 PM","12:30 PM","01:00 PM","01:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM"];

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal slide-in" style={{ maxWidth: 480 }}>
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
              {mode === "add" ? "📅 Schedule Appointment" : "✏️ Edit Appointment"}
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              {mode === "add" ? "Book a new appointment slot" : "Modify appointment details"}
            </p>
          </div>
          <button onClick={onCancel} className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--surface2)", color: "var(--text-muted)" }}>✕</button>
        </div>

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-4">
            <div>
              <label className="form-label">Patient Name *</label>
              <input placeholder="e.g. Anjali Mehta" {...inp("patientName")} />
              {err("patientName")}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Doctor *</label>
                <select {...inp("doctor")} className={`form-input form-select ${formik.touched.doctor && formik.errors.doctor ? "error" : ""}`}>
                  <option value="">Select Doctor</option>
                  {DOCTORS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {err("doctor")}
              </div>
              <div>
                <label className="form-label">Type *</label>
                <select {...inp("type")} className={`form-input form-select ${formik.touched.type && formik.errors.type ? "error" : ""}`}>
                  <option value="">Select Type</option>
                  {APPT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {err("type")}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Date *</label>
                <input type="date" {...inp("date")} />
                {err("date")}
              </div>
              <div>
                <label className="form-label">Time *</label>
                <select {...inp("time")} className={`form-input form-select ${formik.touched.time && formik.errors.time ? "error" : ""}`}>
                  {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {err("time")}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Room *</label>
                <input placeholder="e.g. R-204, ICU-01" {...inp("room")} />
                {err("room")}
              </div>
              <div>
                <label className="form-label">Status *</label>
                <select {...inp("status")} className={`form-input form-select ${formik.touched.status && formik.errors.status ? "error" : ""}`}>
                  {["Pending","Confirmed","Urgent","Completed","Cancelled"].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {err("status")}
              </div>
            </div>

            <div>
              <label className="form-label">Notes</label>
              <textarea rows={2} placeholder="Any special notes or instructions..."
                {...formik.getFieldProps("notes")}
                className="form-input" style={{ resize: "none" }} />
            </div>
          </div>

          <div className="flex justify-end gap-3 px-6 py-4 border-t" style={{ borderColor: "var(--border)", background: "var(--surface2)" }}>
            <button type="button" onClick={onCancel} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-teal">
              {mode === "add" ? "✓ Book Appointment" : "✓ Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
