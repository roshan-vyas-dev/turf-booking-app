import { useEffect, useState } from "react";
import api from "../../api/axios";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/bookings")
      .then((response) => {
        setBookings(response.data.bookings);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data.");
        setLoading(false);
      });
  }, []);

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "confirmed",
  ).length;

  const pendingPayments = bookings.filter(
    (booking) => booking.paymentStatus === "pending",
  ).length;

  const totalRevenue = bookings.reduce((total, booking) => {
    if (booking.paymentStatus === "paid") {
      return total + booking.amount;
    }

    return total;
  }, 0);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-800">
            {bookings.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Confirmed Bookings</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {confirmedBookings}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Pending Payments</p>
          <h2 className="mt-2 text-3xl font-bold text-yellow-600">
            {pendingPayments}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            ₹{totalRevenue}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
