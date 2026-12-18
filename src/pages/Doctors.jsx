import { useEffect, useState } from "react";
import { getDoctors } from "../services/api";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(""); // controlled input
  const [specialty, setSpecialty] = useState("All");

  // Load doctors from the API when the page opens.
  useEffect(() => {
    async function loadDoctors() {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        setError("Failed to load doctors. Make sure the API server is running (npm run server).");
      }
      setLoading(false);
    }

    loadDoctors();
  }, []);

  const specialties = ["All", ...new Set(doctors.map((d) => d.specialty))];
  const filtered = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) &&
      (specialty === "All" || d.specialty === specialty)
  );

  return (
    <div>
      <div className="text-center mb-7">
        <h1>Find Your Doctor</h1>
        <p className="fg-2">Search by name, filter by specialty, and book your appointment online.</p>
      </div>
      <div className="row g-3 mb-7">
        <div className="md:col-8">
          <input className="form-control" placeholder="🔍 Search doctors by name..."
                 value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="md:col-4">
          <select className="form-control" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="spinner-border fg-primary" role="status" />
          <p className="mt-3">Loading doctors...</p>
        </div>
      )}
      {error && <div className="alert theme-danger">{error}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="alert theme-warning text-center">No doctors match your search. Try another name or specialty.</div>
      )}
      <div className="row g-5">
        {filtered.map((doctor) => (
          <div className="md:col-6 lg:col-4" key={doctor.id}>
            <DoctorCard doctor={doctor} />
          </div>
        ))}
      </div>
    </div>
  );
}
