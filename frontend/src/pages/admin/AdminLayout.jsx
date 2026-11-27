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
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-2xl font-bold">TurfBook Admin</h2>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/turfs">Manage Turfs</Link>
        <Link to="/admin/bookings">Manage Bookings</Link>
        <button
          onClick={handleLogout}
          className="mt-8 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
