import { createBrowserRouter, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Doctors from "../pages/Doctors";
import DoctorDetails from "../pages/DoctorDetails";
import BookAppointment from "../pages/BookAppointment";
import Appointments from "../pages/Appointments";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

function Layout() {
  return (
    <>
      <Navbar />
      <main className="container pb-12">
        <Outlet />
      </main>
      <footer className="text-center fg-2 py-5 border-top">
        Medical App — ITI Menofya | DotNet Belts T25/26
      </footer>
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Doctors /> },
      { path: "/doctors/:id", element: <DoctorDetails /> },
      { path: "/book", element: <BookAppointment /> },
      { path: "/appointments", element: <Appointments /> },
      { path: "/profile", element: <Profile /> },
      { path: "*", element: <NotFound /> },
    ],
  },
], {
  // On GitHub Pages the app lives under /medical-app-react/;
  // Vite sets BASE_URL from the build base, locally it is "/".
  basename: import.meta.env.BASE_URL,
});

export default router;
