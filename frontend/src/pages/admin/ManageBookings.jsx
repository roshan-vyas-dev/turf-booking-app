import { useEffect, useState } from "react";
import api from "../../api/axios";
import formatTime from "../../utils/formatTime";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refundingId, setRefundingId] = useState(null);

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

  const handleProcessRefund = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to process this refund?",
    );

    if (!confirmed) return;

    try {
      setRefundingId(id);

      await api.patch(`/api/bookings/${id}/refund`);

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking._id === id
            ? { ...booking, refundStatus: "refunded" }
            : booking,
        ),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to process refund.");
    } finally {
      setRefundingId(null);
    }
  };

  
return (
  <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
          Administration
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
          Manage Bookings
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          View customer bookings, monitor payments and manage refunds.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl bg-white p-6 text-gray-500 shadow-sm">
          Loading bookings...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && bookings.length === 0 && (
        <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">
            No bookings found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Customer bookings will appear here.
          </p>
        </div>
      )}

      {/* Booking Cards */}
      {!loading && !error && bookings.length > 0 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              {/* Customer Details */}
              <div>
                <h2 className="mb-3 text-lg font-bold text-gray-900">
                  Customer Details
                </h2>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">Name:</span>{" "}
                  {booking.user?.username || "Unknown"}
                </p>

                <p className="mt-2 break-all text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">Email:</span>{" "}
                  {booking.user?.email || "Unknown"}
                </p>
              </div>

              {/* Turf Details */}
              <div className="mt-5 border-t border-gray-100 pt-5">
                <h2 className="mb-3 text-lg font-bold text-gray-900">
                  Turf Details
                </h2>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">Name:</span>{" "}
                  {booking.turf?.name || "Turf unavailable"}
                </p>

                <p className="mt-2 text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">Location:</span>{" "}
                  {booking.turf?.location || "Unknown"}
                </p>
              </div>

              {/* Booking Information */}
              <div className="mt-5 border-t border-gray-100 pt-5">
                <h2 className="mb-3 text-lg font-bold text-gray-900">
                  Booking Information
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs font-medium text-gray-500">
                      Booking Date
                    </p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {new Date(booking.bookingDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs font-medium text-gray-500">
                      Time Slot
                    </p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="mt-5 border-t border-gray-100 pt-5">
                <h2 className="mb-3 text-lg font-bold text-gray-900">
                  Booking Status
                </h2>

                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                    Booking: {booking.status}
                  </span>

                  <span className="rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-semibold capitalize text-yellow-700">
                    Payment: {booking.paymentStatus}
                  </span>

                  <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold capitalize text-purple-700">
                    Refund: {booking.refundStatus}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                {booking.status === "cancelled" &&
                  booking.paymentStatus === "paid" &&
                  booking.refundStatus === "pending" && (
                    <button
                      type="button"
                      onClick={() => handleProcessRefund(booking._id)}
                      disabled={refundingId === booking._id}
                      className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {refundingId === booking._id
                        ? "Processing..."
                        : "Process Refund"}
                    </button>
                  )}

                {booking.status !== "cancelled" && (
                  <button
                    type="button"
                    onClick={() => handleCancelBooking(booking._id)}
                    className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

}

export default ManageBookings;
