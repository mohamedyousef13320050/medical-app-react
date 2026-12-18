import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createAppointment, getDoctors } from "../services/api";
import useAppStore from "../stores/useAppStore";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [serverError, setServerError] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      patientName: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
      doctorId: searchParams.get("doctorId") || "",
      date: "",
      time: "",
      note: "",
    },
  });

  useEffect(() => {
    getDoctors().then(setDoctors).catch(() => setServerError("Failed to load doctors. Is the API running?"));
  }, []);

  const selectedDoctor = doctors.find((d) => d.id === watch("doctorId"));
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (data) => {
    setServerError("");
    try {
      await createAppointment({
        ...data,
        doctorName: selectedDoctor ? selectedDoctor.name : "",
        createdAt: new Date().toISOString(),
      });
      navigate("/appointments", { state: { message: "✅ Appointment booked successfully!" } });
    } catch {
      setServerError("Booking failed. Make sure the API server is running (npm run server).");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="md:col-8 lg:col-6">
        <h2 className="mb-5">Book Appointment</h2>
        {serverError && <div className="alert theme-danger">{serverError}</div>}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="card card-body shadow-sm">
          <div className="mb-5">
            <label className="form-label">Patient name *</label>
            <input className={`form-control ${errors.patientName ? "is-invalid" : ""}`}
                   {...register("patientName", { required: "Name is required", minLength: { value: 3, message: "Name must be at least 3 characters" } })} />
            {errors.patientName && <div className="invalid-feedback">{errors.patientName.message}</div>}
          </div>
          <div className="mb-5">
            <label className="form-label">Email *</label>
            <input type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`}
                   {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
            {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
          </div>
          <div className="mb-5">
            <label className="form-label">Phone *</label>
            <input className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                   {...register("phone", { required: "Phone is required", pattern: { value: /^01[0-9]{9}$/, message: "Enter a valid Egyptian mobile number (01xxxxxxxxx)" } })} />
            {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
          </div>
          <div className="mb-5">
            <label className="form-label">Doctor *</label>
            <select className={`form-control ${errors.doctorId ? "is-invalid" : ""}`}
                    {...register("doctorId", { required: "Please choose a doctor" })}>
              <option value="">-- Choose a doctor --</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>
              ))}
            </select>
            {errors.doctorId && <div className="invalid-feedback">{errors.doctorId.message}</div>}
          </div>
          <div className="row">
            <div className="md:col-6 mb-5">
              <label className="form-label">Date *</label>
              <input type="date" min={today} className={`form-control ${errors.date ? "is-invalid" : ""}`}
                     {...register("date", { required: "Date is required" })} />
              {errors.date && <div className="invalid-feedback">{errors.date.message}</div>}
            </div>
            <div className="md:col-6 mb-5">
              <label className="form-label">Time *</label>
              <select className={`form-control ${errors.time ? "is-invalid" : ""}`}
                      {...register("time", { required: "Please choose a time" })}>
                <option value="">-- Choose time --</option>
                {(selectedDoctor?.slots || ["10:00", "11:00", "12:00", "13:00", "14:00"]).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.time && <div className="invalid-feedback">{errors.time.message}</div>}
            </div>
          </div>
          <div className="mb-5">
            <label className="form-label">Note (optional)</label>
            <textarea className="form-control" rows="2" {...register("note")} placeholder="Anything the doctor should know?" />
          </div>
          <button className="btn btn-solid theme-primary w-100" disabled={isSubmitting}>
            {isSubmitting ? "Booking..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
