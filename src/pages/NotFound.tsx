import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page-x hero-height flex flex-col items-center justify-center text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <p className="mt-3 text-white/70">This page does not exist.</p>
      <Link to="/" className="btn btn-solid mt-6">
        Back Home
      </Link>
    </main>
  );
}
