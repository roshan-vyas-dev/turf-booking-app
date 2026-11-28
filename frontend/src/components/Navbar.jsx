
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

function Navbar() {
  const { user, logout } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="border-b bg-white px-6 py-6 shadow-sm">
      <div className="relative mx-auto flex max-w-7xl flex-col px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-green-600">
            TurfBook
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-4 md:flex">
            {/* Admin */}
            {user?.role === "admin" && (
              <Link to="/admin" className="px-4 py-2 hover:text-green-600">
                Admin Dashboard
              </Link>
            )}

            {/* Normal User */}
            {user?.role === "user" && (
              <>
                <Link to="/" className="px-4 py-2 hover:text-green-600">
                  Home
                </Link>

                <Link
                  to="/bookings"
                  className="px-4 py-2 hover:text-green-600"
                >
                  My Bookings
                </Link>
              </>
            )}

            {/* Guest */}
            {!user && (
              <>
                <Link
                  to="/login"
                  className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 hover:text-green-600"
                >
                  Register
                </Link>
              </>
            )}

            {/* Logout */}
            {user && (
              <button
                onClick={handleLogout}
                className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute right-0 top-full z-50 mt-2 flex w-56 flex-col gap-1 rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
            {/* Home */}
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block rounded-lg px-4 py-3 font-medium hover:bg-green-50 hover:text-green-700"
            >
              Home
            </Link>

            {/* Guest */}
            {!user && (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white hover:bg-green-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-4 py-3 font-medium hover:bg-green-50 hover:text-green-700"
                >
                  Register
                </Link>
              </>
            )}

            {/* Normal User */}
            {user?.role === "user" && (
              <Link
                to="/bookings"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium hover:bg-green-50 hover:text-green-700"
              >
                My Bookings
              </Link>
            )}

            {/* Admin */}
            {user?.role === "admin" && (
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium hover:bg-green-50 hover:text-green-700"
              >
                Admin Dashboard
              </Link>
            )}

            {/* Logout */}
            {user && (
              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-4 py-3 text-center font-semibold text-white hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
