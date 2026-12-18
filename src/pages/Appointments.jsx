import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { deleteAppointment, getAppointments, updateAppointment } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(useLocation().state?.message || "");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ date: "", time: "" });
  const dialogRef = useRef(null);

  useEffect(() => {
    if (editing && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [editing]);

  const load = () => {
    setLoading(true);
    getAppointments()
      .then(setAppointments)
      .catch(() => setError("Failed to load appointments. Is the API server running?"))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (appointment) => {
    if (!window.confirm(`Cancel appointment with ${appointment.doctorName} on ${appointment.date}?`)) return;
    try {
      await deleteAppointment(appointment.id);
      setAppointments((list) => list.filter((a) => a.id !== appointment.id));
      setMessage("🗑️ Appointment cancelled.");
    } catch {
      setError("Delete failed. Please try again.");
    }
  };

  const startEdit = (appointment) => {
    setEditing(appointment);
    setEditForm({ date: appointment.date, time: appointment.time });
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateAppointment(editing.id, { ...editing, ...editForm });
      setAppointments((list) => list.map((a) => (a.id === updated.id ? updated : a)));
      setEditing(null);
      setMessage("✅ Appointment rescheduled successfully!");
    } catch {
      setError("Update failed. Please try again.");
    }
  };

  return (
    <div>
      <h2 className="mb-5">My Appointments</h2>
      {message && <div className="alert theme-success">{message}</div>}
      {error && <div className="alert theme-danger">{error}</div>}
      {loading && <div className="text-center py-12"><div className="spinner-border fg-primary" /></div>}
      {!loading && appointments.length === 0 && (
        <div className="alert theme-info text-center">
          You have no appointments yet. <Link to="/book">Book your first appointment</Link>
        </div>
      )}
      <div className="row g-5">
        {appointments.map((a) => (
          <div className="md:col-6 lg:col-4" key={a.id}>
            <AppointmentCard appointment={a} onEdit={startEdit} onDelete={handleDelete} />
          </div>
        ))}
      </div>

      {editing && (
        <dialog className="dialog" ref={dialogRef} onClose={() => setEditing(null)}>
          <form onSubmit={saveEdit}>
            <div className="dialog-header">
              <h5 className="dialog-title">Reschedule — {editing.doctorName}</h5>
              <button type="button" className="btn-close" onClick={() => setEditing(null)} aria-label="Close" />
            </div>
            <div className="dialog-body">
              <label className="form-label">New date</label>
              <input type="date" className="form-control mb-5" required
                     value={editForm.date} onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} />
              <label className="form-label">New time</label>
              <input type="time" className="form-control" required
                     value={editForm.time} onChange={(e) => setEditForm({ ...editForm, time: e.target.value })} />
            </div>
            <div className="dialog-footer">
              <button type="button" className="btn btn-solid theme-secondary" onClick={() => setEditing(null)}>Close</button>
              <button className="btn btn-solid theme-primary">Save changes</button>
            </div>
          </form>
        </dialog>
      )}
    </div>
  );
}
