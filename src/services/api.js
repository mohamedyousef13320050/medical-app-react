import axios from "axios";
import doctorsData from "../data/doctors.json";

// Locally the API is json-server on port 3001 (npm run server).
// On the public deployment there is no json-server, so the same
// functions fall back to bundled doctor data + localStorage
// appointments, keeping every page and CRUD action working.
const apiUrl = import.meta.env.VITE_API_URL;
const useMock = !apiUrl && window.location.hostname !== "localhost";

const api = axios.create({
  baseURL: apiUrl || "http://localhost:3001",
});

function loadAppointments() {
  return JSON.parse(localStorage.getItem("appointments") || "[]");
}
function saveAppointments(list) {
  localStorage.setItem("appointments", JSON.stringify(list));
}

// Doctors
export async function getDoctors() {
  if (useMock) return doctorsData;
  const response = await api.get("/doctors");
  return response.data;
}

export async function getDoctorById(id) {
  if (useMock) return doctorsData.find((d) => String(d.id) === String(id));
  const response = await api.get(`/doctors/${id}`);
  return response.data;
}

// Appointments (CRUD)
export async function getAppointments() {
  if (useMock) return loadAppointments();
  const response = await api.get("/appointments");
  return response.data;
}

export async function createAppointment(data) {
  if (useMock) {
    const list = loadAppointments();
    const created = { ...data, id: String(Date.now()) };
    list.push(created);
    saveAppointments(list);
    return created;
  }
  const response = await api.post("/appointments", data);
  return response.data;
}

export async function updateAppointment(id, data) {
  if (useMock) {
    const list = loadAppointments().map((a) =>
      String(a.id) === String(id) ? { ...data, id: a.id } : a
    );
    saveAppointments(list);
    return list.find((a) => String(a.id) === String(id));
  }
  const response = await api.put(`/appointments/${id}`, data);
  return response.data;
}

export async function deleteAppointment(id) {
  if (useMock) {
    saveAppointments(loadAppointments().filter((a) => String(a.id) !== String(id)));
    return {};
  }
  const response = await api.delete(`/appointments/${id}`);
  return response.data;
}

export default api;
