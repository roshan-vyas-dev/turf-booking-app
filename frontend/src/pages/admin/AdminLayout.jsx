
import { Outlet, Link, useNavigate } from "react-router-dom";
import useAuth from "../../context/useAuth";

function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <aside className="fixed left-0 top-0 z-[9999] flex h-screen w-64 flex-col bg-gray-900 p-6 text-white">
        <h2 className="mb-10 text-2xl font-bold">TurfBook Admin</h2>

        <nav className="flex flex-col gap-6">
          <Link
            to="/admin"
            className="block rounded-lg px-3 py-2 transition hover:bg-gray-800 hover:text-green-400"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/turfs"
            className="block rounded-lg px-3 py-2 transition hover:bg-gray-800 hover:text-green-400"
          >
            Manage Turfs
          </Link>

          <Link
            to="/admin/bookings"
            className="block rounded-lg px-3 py-2 transition hover:bg-gray-800 hover:text-green-400"
          >
            Manage Bookings
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto rounded-lg bg-red-500 px-4 py-3 font-semibold hover:bg-red-600"
        >
          Logout
        </button>
      </aside>

      <main className="ml-64 min-h-screen p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
