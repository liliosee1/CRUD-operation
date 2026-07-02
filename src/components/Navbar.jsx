import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-slate-200 bg-white/95 px-5 py-4 shadow-sm shadow-slate-200/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/" className="text-lg font-bold text-slate-900">
            Story CRUD App
          </Link>
          <p className="text-sm text-slate-500">CREATE, READ, UPDATE, DELETE YOUR OWN stories.</p>
        </div>
        <nav className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
          >
            Home
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/stories/new"
                className="rounded-full border border-sky-600 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
              >
                Add Story
              </Link>
              <span className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                {user?.email ? `Welcome back, ${user.email}` : "Signed in"}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <span className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                Guest User
              </span>
              <Link
                to="/login"
                className="rounded-full border border-sky-600 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
              >
                Login
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
