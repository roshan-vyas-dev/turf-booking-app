import api from "../api/axios.js";
import { useState, useEffect, useCallback } from "react";
import formatTime from "../utils/formatTime";
import { Link } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = useCallback(async () => {
    try {
      const response = await api.get("/api/bookings/my");
      setBookings(response.data.bookings);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    try {
      setCancellingId(bookingId);
      await api.patch(`/api/bookings/${bookingId}/cancel`);
      await fetchBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel bookings");
    } finally {
      setCancellingId(null);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchBookings();
    });
  }, [fetchBookings]);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Track your turf reservations, payments and refunds.
          </p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white px-6 py-4 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Bookings</p>
          <p className="mt-1 text-3xl font-extrabold text-green-700">
            {bookings.length}
          </p>
        </div>
      </div>

      {loading ? (
        <p>Loading bookings...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <h2 className="text-xl font-bold text-gray-800">No bookings yet</h2>
          <p className="mt-2 text-gray-500">
            Find your favourite turf and book your first game!
          </p>
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking._id}
            className="mb-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-gray-900">
              {booking.turf.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {booking.turf.location}
            </p>

            <p className="mt-2 font-semibold text-gray-900">
              Amount: ₹{booking.amount}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Booking Date
                </p>
                <p className="mt-2 font-semibold text-gray-900">
                  {new Date(booking.bookingDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Time Slot
                </p>
                <p className="mt-2 font-semibold text-gray-900">
                  {formatTime(booking.startTime)} –{" "}
                  {formatTime(booking.endTime)}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <span
                className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${
                  booking.status === "confirmed"
                    ? "bg-green-100 text-green-700"
                    : booking.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {booking.status}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${
                  booking.paymentStatus === "paid"
                    ? "bg-green-100 text-green-700"
                    : booking.paymentStatus === "failed"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                Payment: {booking.paymentStatus}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${
                  booking.refundStatus === "refunded"
                    ? "bg-green-100 text-green-700"
                    : booking.refundStatus === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                Refund: {booking.refundStatus}
              </span>
            </div>
            {/* cancel booking */}
            <div className="mt-5 flex flex-wrap gap-3">
              {booking.status !== "cancelled" && (
                <button
                  onClick={() => handleCancelBooking(booking._id)}
                  disabled={cancellingId === booking._id}
                  className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cancellingId === booking._id
                    ? "Cancelling..."
                    : "Cancel Booking"}
                </button>
              )}

              {booking.status !== "cancelled" &&
                booking.paymentStatus !== "paid" && (
                  <button
                    className=" rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition duration-200 hover:bg-green-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    onClick={async () => {
                      try {
                        const response = await api.post(
                          `/api/payments/${booking._id}/order`,
                        );
                        const order = response.data.order;

                        const options = {
                          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                          amount: order.amount,
                          currency: order.currency,
                          order_id: order.id,

                          handler: async function (response) {
                            try {
                              const verifyResponse = await api.post(
                                `/api/payments/${booking._id}/verify`,
                                {
                                  razorpay_order_id: response.razorpay_order_id,
                                  razorpay_payment_id:
                                    response.razorpay_payment_id,
                                  razorpay_signature:
                                    response.razorpay_signature,
                                },
                              );

                              console.log(verifyResponse.data);
                              fetchBookings();
                            } catch (error) {
                              console.log(
                                error.response?.data || error.message,
                              );
                            }
                          },
                        };
                        const razorpay = new window.Razorpay(options);

                        razorpay.on(
                          "payment.failed",
                          async function (response) {
                            try {
                              await api.post(
                                `/api/payments/${booking._id}/failed`,
                                {
                                  razorpay_order_id: order.id,
                                },
                              );

                              await fetchBookings();
                            } catch (error) {
                              console.log(
                                error.response?.data || error.message,
                              );
                            }

                            alert(
                              "Payment failed: " + response.error.description,
                            );
                          },
                        );

                        razorpay.open();
                      } catch (error) {
                        console.log(error.response.data);
                      }
                    }}
                  >
                    Pay Now
                  </button>
                )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;
