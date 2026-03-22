export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  blood: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  condition: string;
  ward: string;
  doctor: string;
  status: "Stable" | "Critical" | "Monitoring" | "Recovering" | "Discharged";
  admitted: string;
  notes: string;
  bp: string;
  hr: number;
  temp: number;
  spo2: number;
};

export type Appointment = {
  id: string;
  patientName: string;
  doctor: string;
  type: string;
  date: string;
  time: string;
  room: string;
  status: "Confirmed" | "Pending" | "Urgent" | "Completed" | "Cancelled";
  notes: string;
};

export const PATIENTS: Patient[] = [
  { id: "P-1001", name: "Anjali Mehta", age: 34, gender: "Female", blood: "B+", phone: "+91 98201 11234", email: "anjali.m@email.com", city: "Mumbai", address: "14, Sea View Apt, Bandra West", condition: "Hypertension", ward: "Cardiology", doctor: "Dr. R. Rao", status: "Stable", admitted: "2026-03-10", notes: "Patient responding well to medication. Monitor BP twice daily.", bp: "128/82", hr: 74, temp: 98.4, spo2: 98 },
  { id: "P-1002", name: "Rajan Verma", age: 58, gender: "Male", blood: "O+", phone: "+91 97300 22345", email: "rajan.v@email.com", city: "Delhi", address: "7B, Safdarjung Enclave", condition: "Type 2 Diabetes", ward: "Endocrinology", doctor: "Dr. P. Sharma", status: "Critical", admitted: "2026-03-18", notes: "Insulin dosage adjusted. Blood sugar highly unstable.", bp: "145/92", hr: 88, temp: 99.1, spo2: 94 },
  { id: "P-1003", name: "Priya Nair", age: 27, gender: "Female", blood: "A+", phone: "+91 94500 33456", email: "priya.n@email.com", city: "Kochi", address: "22, Marine Drive, Ernakulam", condition: "Asthma", ward: "Pulmonology", doctor: "Dr. K. Patel", status: "Stable", admitted: "2026-03-08", notes: "Inhaler prescribed. Avoid cold environments.", bp: "118/76", hr: 68, temp: 98.6, spo2: 97 },
  { id: "P-1004", name: "Suresh Kumar", age: 45, gender: "Male", blood: "AB-", phone: "+91 99100 44567", email: "suresh.k@email.com", city: "Bangalore", address: "55, Koramangala 4th Block", condition: "Cardiac Arrhythmia", ward: "Cardiology", doctor: "Dr. A. Singh", status: "Monitoring", admitted: "2026-03-19", notes: "Continuous ECG monitoring required.", bp: "132/88", hr: 92, temp: 98.2, spo2: 96 },
  { id: "P-1005", name: "Meena Joshi", age: 62, gender: "Female", blood: "A-", phone: "+91 96200 55678", email: "meena.j@email.com", city: "Pune", address: "3, Aundh Gaon Road", condition: "Osteoporosis", ward: "Orthopedics", doctor: "Dr. R. Rao", status: "Stable", admitted: "2026-03-12", notes: "Calcium supplements started. Physiotherapy 3x weekly.", bp: "122/78", hr: 71, temp: 98.5, spo2: 99 },
  { id: "P-1006", name: "Arjun Desai", age: 40, gender: "Male", blood: "B-", phone: "+91 93400 66789", email: "arjun.d@email.com", city: "Ahmedabad", address: "9, Satellite Road", condition: "Kidney Stone", ward: "Nephrology", doctor: "Dr. S. Mehta", status: "Recovering", admitted: "2026-03-15", notes: "Post-lithotripsy. High water intake recommended.", bp: "120/80", hr: 76, temp: 98.7, spo2: 98 },
  { id: "P-1007", name: "Sunita Rao", age: 51, gender: "Female", blood: "O-", phone: "+91 98700 77890", email: "sunita.r@email.com", city: "Hyderabad", address: "12, Jubilee Hills", condition: "Thyroid Disorder", ward: "Endocrinology", doctor: "Dr. P. Sharma", status: "Stable", admitted: "2026-03-05", notes: "TSH levels normalizing. Continue Levothyroxine.", bp: "125/82", hr: 70, temp: 98.3, spo2: 99 },
  { id: "P-1008", name: "Vikram Malhotra", age: 67, gender: "Male", blood: "B+", phone: "+91 90100 88901", email: "vikram.m@email.com", city: "Jaipur", address: "45, Civil Lines", condition: "COPD", ward: "Pulmonology", doctor: "Dr. K. Patel", status: "Critical", admitted: "2026-03-20", notes: "Oxygen support ongoing. Pulmonologist review daily.", bp: "148/96", hr: 96, temp: 99.5, spo2: 91 },
];

export const APPOINTMENTS: Appointment[] = [
  { id: "APT-201", patientName: "Anjali Mehta", doctor: "Dr. R. Rao", type: "Follow-up", date: "2026-03-22", time: "09:00 AM", room: "R-204", status: "Confirmed", notes: "Check BP trends and medication response." },
  { id: "APT-202", patientName: "Rajan Verma", doctor: "Dr. P. Sharma", type: "Emergency Review", date: "2026-03-22", time: "10:30 AM", room: "R-101", status: "Urgent", notes: "Blood sugar spike — immediate review needed." },
  { id: "APT-203", patientName: "Walk-in Patient", doctor: "Dr. A. Singh", type: "Consultation", date: "2026-03-22", time: "12:00 PM", room: "R-305", status: "Pending", notes: "" },
  { id: "APT-204", patientName: "Priya Nair", doctor: "Dr. K. Patel", type: "Routine Check", date: "2026-03-22", time: "02:00 PM", room: "R-204", status: "Confirmed", notes: "Breathing test and inhaler review." },
  { id: "APT-205", patientName: "Suresh Kumar", doctor: "Dr. A. Singh", type: "ECG Review", date: "2026-03-22", time: "04:00 PM", room: "R-102", status: "Confirmed", notes: "Review 24hr Holter monitor results." },
  { id: "APT-206", patientName: "Meena Joshi", doctor: "Dr. R. Rao", type: "X-Ray Review", date: "2026-03-23", time: "10:00 AM", room: "R-301", status: "Pending", notes: "Spine X-ray results discussion." },
  { id: "APT-207", patientName: "Vikram Malhotra", doctor: "Dr. K. Patel", type: "ICU Evaluation", date: "2026-03-23", time: "11:30 AM", room: "ICU-02", status: "Urgent", notes: "Escalating COPD — ICU transfer possible." },
];

export const WARDS = ["Cardiology", "Pulmonology", "Orthopedics", "Endocrinology", "Nephrology", "Neurology", "General"];
export const DOCTORS = ["Dr. R. Rao", "Dr. P. Sharma", "Dr. K. Patel", "Dr. A. Singh", "Dr. S. Mehta"];
export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
export const APPT_TYPES = ["Follow-up", "Consultation", "Emergency Review", "Routine Check", "ECG Review", "X-Ray Review", "ICU Evaluation", "Discharge Planning"];

export const TREND_DATA = [
  { month: "Oct", admitted: 98, discharged: 87 },
  { month: "Nov", admitted: 112, discharged: 102 },
  { month: "Dec", admitted: 134, discharged: 118 },
  { month: "Jan", admitted: 121, discharged: 110 },
  { month: "Feb", admitted: 109, discharged: 98 },
  { month: "Mar", admitted: 143, discharged: 124 },
];

export const STATUS_META: Record<string, { color: string; bg: string; dot: string }> = {
  Stable:     { color: "#059669", bg: "#d1fae5", dot: "#10b981" },
  Critical:   { color: "#dc2626", bg: "#fee2e2", dot: "#ef4444" },
  Monitoring: { color: "#d97706", bg: "#fef3c7", dot: "#f59e0b" },
  Recovering: { color: "#0891b2", bg: "#cffafe", dot: "#06b6d4" },
  Discharged: { color: "#6b7280", bg: "#f3f4f6", dot: "#9ca3af" },
  Confirmed:  { color: "#059669", bg: "#d1fae5", dot: "#10b981" },
  Pending:    { color: "#d97706", bg: "#fef3c7", dot: "#f59e0b" },
  Urgent:     { color: "#dc2626", bg: "#fee2e2", dot: "#ef4444" },
  Completed:  { color: "#6b7280", bg: "#f3f4f6", dot: "#9ca3af" },
  Cancelled:  { color: "#dc2626", bg: "#fee2e2", dot: "#ef4444" },
};
