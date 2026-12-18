# 🏥 Medical App

A doctor appointment booking web app built with React. Browse doctors, search and filter by specialty, view doctor details, book appointments, and manage (reschedule / cancel) your bookings.

**Course:** ITI Menofya | DotNet Belts T25/26 — React Project
**Student:** Mohamed Yousef Gamal Yousef

## Features

- Doctors list with **search by name** (controlled input) and **filter by specialty**
- Doctor details page (`/doctors/:id`) with working days, slots and fees
- Book appointment form with **React Hook Form** + validation (name, email, Egyptian phone, doctor, date, time)
- My Appointments: full **CRUD** — list, reschedule (edit), cancel/delete with confirmation
- Profile page saved in a **Zustand** store (persisted), auto-fills the booking form; uncontrolled `useRef` inputs example
- Favorite doctors (Zustand)
- **Axios** service layer (`src/services/api.js`) talking to a `json-server` REST API
- Loading, error and empty states on every data page
- Responsive **Bootstrap 6** UI (6.0.0-alpha.2), React Router layout with a 404 page

## Tech Stack

React (Vite) • React Router • Axios • React Hook Form • Zustand • Bootstrap 6 (alpha) • json-server

## How to Run

```bash
npm install
npm start
```

`npm start` runs both servers together (via concurrently):

- Frontend: http://localhost:5173
- API (json-server): http://localhost:3001

Or separately: `npm run server` (API, port 3001) and `npm run dev` (frontend, port 5173).

## API Endpoints (json-server, db.json)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/doctors` | List doctors |
| GET | `/doctors/:id` | Doctor details |
| GET | `/appointments` | List appointments |
| POST | `/appointments` | Create appointment |
| PUT | `/appointments/:id` | Reschedule appointment |
| DELETE | `/appointments/:id` | Cancel appointment |

## Project Structure

```
src/
  components/   Navbar, DoctorCard, AppointmentCard
  pages/        Doctors, DoctorDetails, BookAppointment, Appointments, Profile, NotFound
  services/     api.js (Axios)
  stores/       useAppStore.js (Zustand)
  routes/       router.jsx
  App.jsx, main.jsx
db.json         json-server database (doctors + appointments)
```

## Deployment

Live demo (GitHub Pages): https://mohamedyousef13320050.github.io/medical-app-react/

Locally the app talks to json-server via Axios (see above). The public demo has no json-server, so `src/services/api.js` falls back to bundled doctor data and localStorage appointments there — browsing, search, filtering and booking CRUD all work in the browser. Set `VITE_API_URL` (see `.env.example`) to point the frontend at a hosted API instead.
