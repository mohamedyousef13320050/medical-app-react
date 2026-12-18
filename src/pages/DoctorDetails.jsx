import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDoctorById } from "../services/api";

export default function DoctorDetails() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoctorById(id)
      .then(setDoctor)
      .catch(() => setError("Doctor not found or API server is not running."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-12"><div className="spinner-border fg-primary" /></div>;
  if (error) return <div className="alert theme-danger">{error} <Link to="/">Back to doctors</Link></div>;
  if (!doctor) return null;

  const initials = doctor.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex align-items-center gap-5 mb-5">
          <div className="rounded-circle bg-primary fg-contrast-primary d-flex align-items-center justify-content-center fw-bold"
               style={{ width: 80, height: 80, fontSize: 28 }}>{initials}</div>
          <div>
            <h2 className="mb-0">{doctor.name}</h2>
            <span className="badge theme-info">{doctor.specialty}</span>{" "}
            <span className="fg-warning">★ {doctor.rating}</span>
          </div>
        </div>
        <p>{doctor.description}</p>
        <p><strong>Working days:</strong> {doctor.workingDays.join(", ")}</p>
        <p><strong>Available slots:</strong> {doctor.slots.join(" • ")}</p>
        <p><strong>Consultation fee:</strong> {doctor.fee} EGP</p>
        <div className="d-flex gap-3">
          <Link to={`/book?doctorId=${doctor.id}`} className="btn btn-solid theme-primary">Book Appointment</Link>
          <Link to="/" className="btn btn-outline theme-secondary">Back</Link>
        </div>
      </div>
    </div>
  );
}
