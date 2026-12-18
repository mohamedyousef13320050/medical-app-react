import axios from "axios";

// Axios instance: one place for the API address.
// json-server runs on port 3001 (npm run server).
const api = axios.create({
  baseURL: "http://localhost:3001",
});

// Doctors
export async function getDoctors() {
  const response = await api.get("/doctors");
  return response.data;
}

export async function getDoctorById(id) {
  const response = await api.get(`/doctors/${id}`);
  return response.data;
}

// Appointments (CRUD)
export async function getAppointments() {
  const response = await api.get("/appointments");
  return response.data;
}

export async function createAppointment(data) {
  const response = await api.post("/appointments", data);
  return response.data;
}

export async function updateAppointment(id, data) {
  const response = await api.put(`/appointments/${id}`, data);
  return response.data;
}

export async function deleteAppointment(id) {
  const response = await api.delete(`/appointments/${id}`);
  return response.data;
}

export default api;
