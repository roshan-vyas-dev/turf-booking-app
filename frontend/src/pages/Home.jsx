import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import api from "../api/axios";
import {  useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [appliedLocation, setAppliedLocation] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const filteredTurfs = turfs.filter(
    (turf) =>
      turf.location.toLowerCase().includes(appliedLocation.toLowerCase()) &&
      (appliedMaxPrice === "" || turf.pricePerHour <= Number(appliedMaxPrice)),
  );

  useEffect(() => {
    api
      .get("/api/turfs")
      .then((response) => {
        setTurfs(response.data.turfs);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load turfs. Please try again.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-green-50 px-6 py-20 text-center sm:py-24">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
          Find Your Perfect Turf
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Discover and book the best sports turfs near you.
        </p>
        <button
          type="button"
          onClick={() =>
            document.getElementById("turf-search")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="mt-7 rounded-xl bg-green-700 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800"
        >
          Find Your Turf
        </button>
      </section>

      {/* Turf Search Section */}
      <section id="turf-search" className="px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900">
            Find a Turf Near You
          </h2>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="text"
              placeholder="Enter your location"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="h-12 w-full flex-1 rounded-xl border border-gray-300 bg-white px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />

            <input
              type="number"
              placeholder="Max price per hour"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 sm:w-56"
            />

            <button
              type="button"
              onClick={() => {
                setAppliedLocation(searchLocation);
                setAppliedMaxPrice(maxPrice);
              }}
              className="h-12 w-full rounded-xl bg-green-700 px-6 font-semibold text-white transition hover:bg-green-800 sm:w-auto"
            >
              Search Turfs
            </button>
          </div>
        </div>
      </section>

      {/* Featured Turfs Section */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-gray-900">Featured Turfs</h2>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-4 text-red-600">
              {error}
            </p>
          )}

          {loading && (
            <p className="mt-6 text-center text-gray-500">Loading turfs...</p>
          )}

          {!loading && !error && filteredTurfs.length === 0 && (
            <p className="mt-6 rounded-xl bg-white p-8 text-center text-gray-500">
              No turfs match your filters. Try changing your location or maximum
              price.
            </p>
          )}

          {!loading && !error && filteredTurfs.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTurfs.map((turf) => (
                <div
                  key={turf._id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={
                      turf.images?.[0]?.url || "https://placehold.co/600x400"
                    }
                    alt={turf.name}
                    className="h-48 w-full object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900">
                      {turf.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {turf.location}
                    </p>

                    <p className="mt-3 text-lg font-bold text-green-700">
                      ₹{turf.pricePerHour}
                      <span className="text-sm font-normal text-gray-500">
                        {" "}
                        / hour
                      </span>
                    </p>

                    <button
                      onClick={() => {
                        if (!user) {
                          setShowLoginPopup(true);
                        } else {
                          navigate(`/turfs/${turf._id}`);
                        }
                      }}
                      className="mt-5 block w-full rounded-xl bg-green-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-800"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {showLoginPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl">
            <h2 className="text-xl font-bold text-gray-900">Login Required</h2>

            <p className="mt-3 text-gray-600">
              Please log in to view turf details and explore booking options.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => setShowLoginPopup(false)}
                className="rounded-xl border border-gray-300 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => navigate("/login")}
                className="rounded-xl bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
