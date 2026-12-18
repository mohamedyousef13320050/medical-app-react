import { Link } from "react-router-dom";
import useAppStore from "../stores/useAppStore";

export default function DoctorCard({ doctor }) {
  const { favorites, toggleFavorite } = useAppStore();
  const isFav = favorites.includes(doctor.id);
  const initials = doctor.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex align-items-center gap-5 mb-3">
          <div className="rounded-circle bg-primary fg-contrast-primary d-flex align-items-center justify-content-center fw-bold"
               style={{ width: 56, height: 56, fontSize: 20 }}>{initials}</div>
          <div>
            <h5 className="fw-bold mb-0">{doctor.name}</h5>
            <span className="badge theme-info">{doctor.specialty}</span>{" "}
            <span className="fg-warning">★ {doctor.rating}</span>
          </div>
          <button className={`btn btn-sm ms-auto ${isFav ? "btn-solid theme-danger" : "btn-outline theme-danger"}`}
                  onClick={() => toggleFavorite(doctor.id)} title="Favorite">
            {isFav ? "♥" : "♡"}
          </button>
        </div>
        <p className="fg-2">{doctor.description}</p>
        <p className="mb-1"><strong>Working days:</strong> {doctor.workingDays.join(", ")}</p>
        <p className="mb-5"><strong>Consultation fee:</strong> {doctor.fee} EGP</p>
        <div className="d-flex gap-3">
          <Link to={`/doctors/${doctor.id}`} className="btn btn-outline theme-primary btn-sm">Details</Link>
          <Link to={`/book?doctorId=${doctor.id}`} className="btn btn-solid theme-primary btn-sm">Book Appointment</Link>
        </div>
      </div>
    </div>
  );
}
