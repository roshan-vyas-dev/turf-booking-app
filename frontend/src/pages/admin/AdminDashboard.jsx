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
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
          Overview
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Monitor your turf bookings, payments and revenue.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-gray-500">Total Bookings</p>
          <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
            {bookings.length}
          </h2>
          <p className="mt-2 text-xs text-gray-400">All customer bookings</p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-gray-500">
            Confirmed Bookings
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-green-600">
            {confirmedBookings}
          </h2>
          <p className="mt-2 text-xs text-gray-400">Successfully confirmed</p>
        </div>

        <div className="rounded-2xl border border-yellow-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-gray-500">
            Pending Payments
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-yellow-600">
            {pendingPayments}
          </h2>
          <p className="mt-2 text-xs text-gray-400">Awaiting payment</p>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-gray-500">Total Revenue</p>
          <h2 className="mt-3 text-3xl font-extrabold text-blue-600">
            ₹{totalRevenue}
          </h2>
          <p className="mt-2 text-xs text-gray-400">
            Revenue from paid bookings
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
