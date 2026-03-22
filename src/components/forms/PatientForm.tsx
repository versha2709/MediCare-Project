"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Patient, WARDS, DOCTORS, BLOOD_GROUPS } from "@/lib/data";

const schema = Yup.object({
  name:      Yup.string().min(2, "Min 2 characters").required("Full name is required"),
  age:       Yup.number().min(1,"Must be at least 1").max(120,"Max 120").required("Age is required"),
  gender:    Yup.string().oneOf(["Male","Female","Other"]).required("Gender is required"),
  blood:     Yup.string().required("Blood group is required"),
  phone:     Yup.string().matches(/^[+\d\s-]{10,15}$/, "Enter a valid phone number").required("Phone is required"),
  email:     Yup.string().email("Enter a valid email").required("Email is required"),
  city:      Yup.string().required("City is required"),
  address:   Yup.string().min(5, "Enter full address").required("Address is required"),
  condition: Yup.string().min(3, "Min 3 characters").required("Condition is required"),
  ward:      Yup.string().required("Ward is required"),
  doctor:    Yup.string().required("Assign a doctor"),
  status:    Yup.string().required("Status is required"),
  admitted:  Yup.string().required("Admission date is required"),
  bp:        Yup.string().matches(/^\d{2,3}\/\d{2,3}$/, "Format: 120/80").required("BP is required"),
  hr:        Yup.number().min(30).max(200).required("Heart rate is required"),
  temp:      Yup.number().min(95).max(108).required("Temperature is required"),
  spo2:      Yup.number().min(50).max(100).required("SpO2 is required"),
  notes:     Yup.string(),
});

interface Props {
  initial?: Partial<Patient>;
  onSubmit: (values: Omit<Patient, "id">) => void;
  onCancel: () => void;
  mode: "add" | "edit";
}

const FIELD = ({ label, id, formik, type = "text", placeholder = "" }: {
  label: string; id: keyof Omit<Patient,"id">; formik: ReturnType<typeof useFormik<any>>;
  type?: string; placeholder?: string;
}) => (
  <div>
    <label htmlFor={id} className="form-label">{label}</label>
    <input id={id} type={type} placeholder={placeholder}
      className={`form-input ${formik.touched[id] && formik.errors[id] ? "error" : ""}`}
      {...formik.getFieldProps(id)} />
    {formik.touched[id] && formik.errors[id] && (
      <p className="form-error">⚠ {formik.errors[id] as string}</p>
    )}
  </div>
);

const SELECT = ({ label, id, formik, options }: {
  label: string; id: keyof Omit<Patient,"id">; formik: ReturnType<typeof useFormik<any>>; options: string[];
}) => (
  <div>
    <label htmlFor={id} className="form-label">{label}</label>
    <select id={id}
      className={`form-input form-select ${formik.touched[id] && formik.errors[id] ? "error" : ""}`}
      {...formik.getFieldProps(id)}>
      <option value="">Select {label}</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    {formik.touched[id] && formik.errors[id] && (
      <p className="form-error">⚠ {formik.errors[id] as string}</p>
    )}
  </div>
);

export default function PatientForm({ initial, onSubmit, onCancel, mode }: Props) {
  const formik = useFormik<Omit<Patient, "id">>({
    initialValues: {
      name: initial?.name ?? "",
      age: initial?.age ?? (0 as any),
      gender: initial?.gender ?? "Male",
      blood: initial?.blood ?? "",
      phone: initial?.phone ?? "",
      email: initial?.email ?? "",
      city: initial?.city ?? "",
      address: initial?.address ?? "",
      condition: initial?.condition ?? "",
      ward: initial?.ward ?? "",
      doctor: initial?.doctor ?? "",
      status: initial?.status ?? "Stable",
      admitted: initial?.admitted ?? new Date().toISOString().split("T")[0],
      notes: initial?.notes ?? "",
      bp: initial?.bp ?? "",
      hr: initial?.hr ?? (0 as any),
      temp: initial?.temp ?? (0 as any),
      spo2: initial?.spo2 ?? (0 as any),
    },
    validationSchema: schema,
    onSubmit,
  });

  const hasErrors = Object.keys(formik.errors).length > 0 && formik.submitCount > 0;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
              {mode === "add" ? "➕ Add New Patient" : "✏️ Edit Patient"}
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              {mode === "add" ? "Fill all required fields to register a new patient" : "Update patient information"}
            </p>
          </div>
          <button onClick={onCancel} className="w-8 h-8 rounded-lg flex items-center justify-center text-lg transition-colors"
            style={{ background: "var(--surface2)", color: "var(--text-muted)" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "var(--border)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "var(--surface2)"}>
            ✕
          </button>
        </div>

        {/* Validation error banner */}
        {hasErrors && (
          <div className="mx-6 mt-4 px-4 py-3 rounded-lg flex items-center gap-2 text-sm font-medium"
            style={{ background: "var(--red-light)", color: "var(--red)", border: "1px solid #fca5a5" }}>
            ⚠️ Please fix {Object.keys(formik.errors).length} error(s) before submitting
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-6">

            {/* Section: Personal */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--teal)" }}>1</div>
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>Personal Information</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><FIELD label="Full Name *" id="name" formik={formik} placeholder="e.g. Anjali Mehta" /></div>
                <FIELD label="Age *" id="age" formik={formik} type="number" placeholder="34" />
                <SELECT label="Gender *" id="gender" formik={formik} options={["Male","Female","Other"]} />
                <SELECT label="Blood Group *" id="blood" formik={formik} options={BLOOD_GROUPS} />
                <FIELD label="Phone *" id="phone" formik={formik} placeholder="+91 98201 11234" />
                <div className="col-span-2"><FIELD label="Email *" id="email" formik={formik} type="email" placeholder="patient@email.com" /></div>
                <FIELD label="City *" id="city" formik={formik} placeholder="Mumbai" />
                <FIELD label="Address *" id="address" formik={formik} placeholder="14, Sea View Apt, Bandra West" />
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Section: Clinical */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--blue)" }}>2</div>
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>Clinical Details</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><FIELD label="Medical Condition *" id="condition" formik={formik} placeholder="e.g. Hypertension, Type 2 Diabetes" /></div>
                <SELECT label="Ward *" id="ward" formik={formik} options={WARDS} />
                <SELECT label="Assigned Doctor *" id="doctor" formik={formik} options={DOCTORS} />
                <SELECT label="Status *" id="status" formik={formik} options={["Stable","Critical","Monitoring","Recovering","Discharged"]} />
                <FIELD label="Admission Date *" id="admitted" formik={formik} type="date" />
              </div>
            </div>

            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Section: Vitals */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--amber)" }}>3</div>
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>Vitals</span>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <FIELD label="Blood Pressure *" id="bp" formik={formik} placeholder="120/80" />
                <FIELD label="Heart Rate *" id="hr" formik={formik} type="number" placeholder="72" />
                <FIELD label="Temperature °F *" id="temp" formik={formik} type="number" placeholder="98.6" />
                <FIELD label="SpO2 % *" id="spo2" formik={formik} type="number" placeholder="98" />
              </div>
            </div>

            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="form-label">Clinical Notes</label>
              <textarea id="notes" rows={3} placeholder="Any observations, medications, or special instructions..."
                className="form-input" style={{ resize: "none" }}
                {...formik.getFieldProps("notes")} />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t gap-3" style={{ borderColor: "var(--border)", background: "var(--surface2)" }}>
            <button type="button" onClick={formik.handleReset}
              className="btn btn-outline text-xs">
              ↺ Reset
            </button>
            <div className="flex gap-3">
              <button type="button" onClick={onCancel} className="btn btn-outline">Cancel</button>
              <button type="submit" disabled={formik.isSubmitting}
                className="btn btn-teal" style={{ opacity: formik.isSubmitting ? 0.7 : 1 }}>
                {formik.isSubmitting ? "Saving..." : mode === "add" ? "✓ Register Patient" : "✓ Save Changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
