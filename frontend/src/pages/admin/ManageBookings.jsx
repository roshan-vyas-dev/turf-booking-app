import { useEffect, useState } from "react";
import api from "../../api/axios";

function ManageBookings() {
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
        setError("Failed to load bookings. Please try again.");
        setLoading(false);
      });
  }, []);

  const handleCancelBooking = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?",
    );

    if (!confirmed) return;

    try {
      await api.patch(`/api/bookings/${id}/cancel`);

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking._id === id ? { ...booking, status: "cancelled" } : booking,
        ),
      );
    } catch (error) {
      console.log(error.message);
      setError("Failed to cancel booking. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold">Manage Bookings</h1>

        {loading && <p className="text-gray-600">Loading bookings...</p>}

        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && bookings.length === 0 && (
          <p className="rounded-lg bg-white p-6 text-gray-600 shadow">
            No bookings found.
          </p>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {bookings.map((booking) => (
              <div key={booking._id} className="rounded-xl bg-white p-5 shadow">
                <h2 className="mb-3 text-lg font-bold text-gray-800">
                  Customer Details
                </h2>

                <p className="text-gray-600">
                  Name: {booking.user?.username || "Unknown"}
                </p>

                <p className="text-gray-600">
                  Email: {booking.user?.email || "Unknown"}
                </p>

                <div className="mt-4 border-t pt-4">
                  <h2 className="mb-3 text-lg font-bold text-gray-800">
                    Turf Details
                  </h2>

                  <p className="text-gray-600">
                    Name: {booking.turf?.name || "Turf unavailable"}
                  </p>

                  <p className="text-gray-600">
                    Location: {booking.turf?.location || "Unknown"}
                  </p>
                </div>

                <div className="mt-4 border-t pt-4">
                  <h2 className="mb-3 text-lg font-bold text-gray-800">
                    Booking Information
                  </h2>

                  <p className="text-gray-600">
                    Date: {new Date(booking.bookingDate).toLocaleDateString()}
                  </p>

                  <p className="text-gray-600">
                    Time: {booking.startTime} - {booking.endTime}
                  </p>
                </div>

                <div className="mt-4 border-t pt-4">
                  <h2 className="mb-3 text-lg font-bold text-gray-800">
                    Status
                  </h2>

                  <p className="text-gray-600">Booking: {booking.status}</p>

                  <p className="text-gray-600">
                    Payment: {booking.paymentStatus}
                  </p>
                </div>

                {/* cancel booking */}
                {booking.status !== "cancelled" && (
                  <button
                    type="button"
                    onClick={() => handleCancelBooking(booking._id)}
                    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageBookings;
