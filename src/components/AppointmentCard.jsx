export default function AppointmentCard({ appointment, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="fw-bold">{appointment.doctorName}</h5>
        <p className="mb-1"><strong>Patient:</strong> {appointment.patientName}</p>
        <p className="mb-1"><strong>Date:</strong> {appointment.date} at {appointment.time}</p>
        <p className="mb-1"><strong>Phone:</strong> {appointment.phone}</p>
        {appointment.note && <p className="mb-3 fg-2">📝 {appointment.note}</p>}
        <div className="d-flex gap-3 mt-5">
          <button className="btn btn-outline theme-warning btn-sm" onClick={() => onEdit(appointment)}>Reschedule</button>
          <button className="btn btn-outline theme-danger btn-sm" onClick={() => onDelete(appointment)}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
