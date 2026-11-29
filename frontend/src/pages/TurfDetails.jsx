import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import formatTime from "../utils/formatTime";

function TurfDetails() {
  const [turf, setTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");

  const { id } = useParams();

  useEffect(() => {
    api
      .get(`/api/turfs/${id}`)
      .then((response) => {
        setTurf(response.data.turf);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load turf details.");
        setLoading(false);
      });
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingError("");
    setBookingMessage("");

    try {
      if (!bookingDate) {
        setBookingError("Please select a booking date.");
        return;
      }

      if (!selectedSlot) {
        setBookingError("Please select a time slot.");
        return;
      }
      const [startTime, endTime] = selectedSlot.split("-");

      const bookingData = {
        turf: turf._id,
        bookingDate,
        startTime,
        endTime,
      };
      const response = await api.post("/api/bookings", bookingData);
      setBookingMessage(response.data.message);
    } catch (error) {
      setBookingError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
         <Link
          to="/"
          className="mb-4 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
        >
          ← Back to Home
        </Link>

        {loading && (
          <p className="py-16 text-center text-gray-500">
            Loading turf details...
          </p>
        )}

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-600">
            {error}
          </p>
        )}

        {turf && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            {/* Turf details */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-3">
              <img
                src={turf.images?.[0]?.url || "https://placehold.co/600x400"}
                alt={turf.name}
                className="h-64 w-full object-cover sm:h-80"
              />

              <div className="space-y-4 p-6 sm:p-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
                    Turf details
                  </p>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                    {turf.name}
                  </h1>
                  <p className="mt-2 text-gray-500">{turf.location}</p>
                </div>

                <div className="rounded-xl bg-green-50 p-4">
                  <p className="text-sm font-medium text-gray-600">
                    Price per hour
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-green-700">
                    ₹{turf.pricePerHour}
                    <span className="text-sm font-medium text-gray-500">
                      {" "}
                      / hour
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Booking form */}
            <div className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Book This Turf
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Choose your preferred date and available time slot.
              </p>

              <form className="mt-6 space-y-5" onSubmit={handleBooking}>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    Booking Date
                  </span>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    Time Slot
                  </span>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="">Select a time slot</option>

                    {turf.availableSlots.map((slot) => (
                      <option
                        key={`${slot.start}-${slot.end}`}
                        value={`${slot.start}-${slot.end}`}
                      >
                        {formatTime(slot.start)} - {formatTime(slot.end)}
                      </option>
                    ))}
                  </select>
                </label>

                {bookingError && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {bookingError}
                  </p>
                )}

                {bookingMessage && (
                  <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {bookingMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  Book Now
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TurfDetails;
