import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-12">
      <h1 className="fs-6xl fw-light">404</h1>
      <p className="fs-lg fw-light">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-solid theme-primary">Go to Home</Link>
    </div>
  );
}
