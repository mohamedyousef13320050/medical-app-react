import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar lg:navbar-expand bg-primary mb-7" data-bs-theme="dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🏥 Medical App</Link>
        <button
          className="btn-icon navbar-toggler"
          type="button"
          data-bs-toggle="drawer"
          data-bs-target="#navDrawer"
          aria-controls="navDrawer"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" aria-hidden="true" />
        </button>
        <dialog className="drawer drawer-end" id="navDrawer" aria-labelledby="navDrawerLabel">
          <div className="drawer-header">
            <h5 className="drawer-title" id="navDrawerLabel">Menu</h5>
            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close" />
          </div>
          <div className="drawer-body">
            <ul className="nav navbar-nav ms-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/" end>Doctors</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/book">Book Appointment</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/appointments">My Appointments</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/profile">Profile</NavLink></li>
            </ul>
          </div>
        </dialog>
      </div>
    </nav>
  );
}
