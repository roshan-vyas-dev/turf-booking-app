import { useState, useEffect } from "react";
import api from "../../api/axios";
import formatTime from "../../utils/formatTime";

function ManageTurfs() {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTurf, setEditingTurf] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    location: "",
    pricePerHour: "",
  });

  const [showCreateForm, setShowCreateForm] = useState(false);

  const [newTurf, setNewTurf] = useState({
    name: "",
    location: "",
    pricePerHour: "",
    images: "",
    availableSlots: [],
  });

  const [selectedImages, setSelectedImages] = useState([]);
  const [imagesToDelete, setImagesToDelete] = useState([]);

  const [newSlot, setNewSlot] = useState({
    start: "",
    end: "",
  });

  const [editSlot, setEditSlot] = useState({
    start: "",
    end: "",
  });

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

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this turf?",
    );

    if (!confirmed) return;
    try {
      await api.delete(`/api/turfs/${id}`);

      const response = await api.get("/api/turfs");
      setTurfs(response.data.turfs);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleEdit = (turf) => {
    setEditingTurf(turf);

    setEditForm({
      name: turf.name,
      location: turf.location,
      pricePerHour: turf.pricePerHour,
      availableSlots: turf.availableSlots || [],
    });
    setEditSlot({ start: "", end: "" });
  };

  const handleUpdate = async () => {
    try {
      setError("");
      const formData = new FormData();

      formData.append("name", editForm.name);
      formData.append("location", editForm.location);
      formData.append("pricePerHour", Number(editForm.pricePerHour));

      formData.append("imagesToDelete", JSON.stringify(imagesToDelete));
      formData.append(
        "availableSlots",
        JSON.stringify(editForm.availableSlots),
      );

      selectedImages.forEach((image) => {
        formData.append("images", image);
      });

      const response = await api.patch(
        `/api/turfs/${editingTurf._id}`,
        formData,
      );

      setTurfs((prevTurfs) =>
        prevTurfs.map((turf) =>
          turf._id === editingTurf._id ? response.data.turf : turf,
        ),
      );

      setEditingTurf(null);
      setImagesToDelete([]);
      setSelectedImages([]);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update turf");
    }
  };

  const handleCreateTurf = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", newTurf.name);
    formData.append("location", newTurf.location);
    formData.append("pricePerHour", newTurf.pricePerHour);
    formData.append("availableSlots", JSON.stringify(newTurf.availableSlots));

    selectedImages.forEach((image) => {
      formData.append("images", image);
    });

    try {
      await api.post("/api/turfs", formData);

      const response = await api.get("/api/turfs");
      setTurfs(response.data.turfs);

      setNewTurf({
        name: "",
        location: "",
        pricePerHour: "",
        images: "",
        availableSlots: [],
      });

      setSelectedImages([]);
      setShowCreateForm(false);
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create turf");
    }
  };

  const handleAddSlot = () => {
    if (!newSlot.start || !newSlot.end) {
      setError("Please select both start and end times");
      return;
    }

    if (newSlot.start >= newSlot.end) {
      setError("End time must be later than start time");
      return;
    }

    setNewTurf({
      ...newTurf,
      availableSlots: [...newTurf.availableSlots, newSlot],
    });

    setNewSlot({ start: "", end: "" });
    setError("");
  };

  const handleAddEditSlot = () => {
    if (!editSlot.start || !editSlot.end) {
      setError("Please select both start and end times");
      return;
    }

    if (editSlot.start >= editSlot.end) {
      setError("End time must be later than start time");
      return;
    }

    setEditForm({
      ...editForm,
      availableSlots: [...editForm.availableSlots, editSlot],
    });

    setEditSlot({ start: "", end: "" });
    setError("");
  };

  const handleRemoveEditSlot = (indexToRemove) => {
    setEditForm({
      ...editForm,
      availableSlots: editForm.availableSlots.filter(
        (_, index) => index !== indexToRemove,
      ),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
              Manage Turfs
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Create, update and manage your turf listings.
            </p>
          </div>

          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            {showCreateForm ? "Close Form" : "+ Add New Turf"}
          </button>
        </div>

        {/* Create Turf Form */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateTurf}
            className="max-w-3xl space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
          >
            <div>
              <h2 className="text-xl font-bold text-gray-900">Add New Turf</h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter turf details and configure available time slots.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Turf name"
                value={newTurf.name}
                onChange={(e) =>
                  setNewTurf({ ...newTurf, name: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <input
                type="text"
                placeholder="Location"
                value={newTurf.location}
                onChange={(e) =>
                  setNewTurf({ ...newTurf, location: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <input
                type="number"
                placeholder="Price per hour"
                value={newTurf.pricePerHour}
                onChange={(e) =>
                  setNewTurf({ ...newTurf, pricePerHour: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Turf Images (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files);

                  if (files.length > 5) {
                    setError("You can upload a maximum of 5 images");
                    setSelectedImages([]);
                    return;
                  }

                  setSelectedImages(files);
                  setError("");
                }}
                className="w-full rounded-xl border border-gray-200 p-3 text-sm"
              />
            </div>

            <div className="space-y-3 rounded-xl bg-gray-50 p-4">
              <h3 className="font-semibold text-gray-800">
                Available Time Slots
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="time"
                  value={newSlot.start}
                  onChange={(e) =>
                    setNewSlot({ ...newSlot, start: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white p-3"
                />

                <input
                  type="time"
                  value={newSlot.end}
                  onChange={(e) =>
                    setNewSlot({ ...newSlot, end: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white p-3"
                />
              </div>

              <button
                type="button"
                onClick={handleAddSlot}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                + Add Slot
              </button>

              {newTurf.availableSlots.map((slot, index) => (
                <p
                  key={index}
                  className="rounded-lg bg-white p-3 text-sm text-gray-700"
                >
                  {formatTime(slot.start)} - {formatTime(slot.end)}
                </p>
              ))}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Create Turf
            </button>
          </form>
        )}

        {/* Loading and Error */}
        {loading && (
          <p className="rounded-xl bg-white p-5 text-gray-500 shadow-sm">
            Loading turfs...
          </p>
        )}

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Turf Listings */}
        {!loading && (
          <div>
            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-900">All Turfs</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your existing turf listings.
              </p>
            </div>

            {turfs.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                <p className="font-semibold text-gray-700">
                  No turfs available yet.
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Add your first turf to get started.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {turfs.map((turf) => (
                  <div
                    key={turf._id}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="h-48 w-full overflow-hidden bg-gray-100">
                      {turf.images?.length > 0 ? (
                        <img
                          src={turf.images[0].url}
                          alt={turf.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                          No image available
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900">
                        {turf.name}
                      </h3>
                      <p className="mt-2 text-sm text-gray-500">
                        {turf.location}
                      </p>
                      <p className="mt-3 text-lg font-bold text-green-700">
                        ₹{turf.pricePerHour}
                        <span className="text-sm font-normal text-gray-500">
                          {" "}
                          / hour
                        </span>
                      </p>

                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => handleEdit(turf)}
                          className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(turf._id)}
                          className="flex-1 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>

                      {/* Edit Turf Form */}
                      {editingTurf?._id === turf._id && (
                        <div className="mt-6 space-y-4 border-t border-gray-100 pt-5">
                          <h3 className="text-lg font-bold text-gray-900">
                            Edit Turf Details
                          </h3>

                          <div className="grid grid-cols-3 gap-3">
                            {editingTurf.images
                              ?.filter(
                                (image) =>
                                  !imagesToDelete.includes(image.publicId),
                              )
                              .map((image, index) => (
                                <div
                                  key={image.publicId || index}
                                  className="relative"
                                >
                                  <img
                                    src={image.url}
                                    alt={`Turf ${index + 1}`}
                                    className="h-24 w-full rounded-lg object-cover"
                                  />

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setImagesToDelete([
                                        ...imagesToDelete,
                                        image.publicId,
                                      ])
                                    }
                                    className="absolute right-1 top-1 rounded-full bg-red-600 px-2 py-1 text-xs font-semibold text-white"
                                  >
                                    Delete
                                  </button>
                                </div>
                              ))}
                          </div>

                          <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                              Add More Images (Optional)
                            </label>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={(e) => {
                                const files = Array.from(e.target.files);
                                setSelectedImages(files);
                              }}
                              className="w-full rounded-xl border border-gray-200 p-3 text-sm"
                            />
                          </div>

                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                            placeholder="Turf name"
                            className="w-full rounded-xl border border-gray-200 p-3"
                          />

                          <input
                            type="text"
                            value={editForm.location}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                location: e.target.value,
                              })
                            }
                            placeholder="Location"
                            className="w-full rounded-xl border border-gray-200 p-3"
                          />

                          <input
                            type="number"
                            value={editForm.pricePerHour}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                pricePerHour: e.target.value,
                              })
                            }
                            placeholder="Price per hour"
                            className="w-full rounded-xl border border-gray-200 p-3"
                          />

                          <div className="space-y-3 rounded-xl bg-gray-50 p-4">
                            <h4 className="font-semibold text-gray-800">
                              Available Time Slots
                            </h4>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              <input
                                type="time"
                                value={editSlot.start}
                                onChange={(e) =>
                                  setEditSlot({
                                    ...editSlot,
                                    start: e.target.value,
                                  })
                                }
                                className="w-full rounded-xl border border-gray-200 bg-white p-3"
                              />

                              <input
                                type="time"
                                value={editSlot.end}
                                onChange={(e) =>
                                  setEditSlot({
                                    ...editSlot,
                                    end: e.target.value,
                                  })
                                }
                                className="w-full rounded-xl border border-gray-200 bg-white p-3"
                              />
                            </div>

                            <button
                              type="button"
                              onClick={handleAddEditSlot}
                              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                              + Add Slot
                            </button>

                            {editForm.availableSlots?.map((slot, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between gap-3 rounded-lg bg-white p-3 text-sm"
                              >
                                <span className="text-gray-700">
                                  {formatTime(slot.start)} -{" "}
                                  {formatTime(slot.end)}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => handleRemoveEditSlot(index)}
                                  className="font-semibold text-red-600 hover:text-red-800"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <button
                              type="button"
                              onClick={handleUpdate}
                              className="flex-1 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
                            >
                              Save Changes
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingTurf(null);
                                setImagesToDelete([]);
                                setSelectedImages([]);
                              }}
                              className="flex-1 rounded-xl bg-gray-100 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-200"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                      
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageTurfs;
