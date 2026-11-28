import Home from "./pages/Home";

import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import MyBookings from "./pages/MyBookings";
import Register from "./pages/Register";
import TurfDetails from "./pages/TurfDetails";
import ManageTurfs from "./pages/admin/ManageTurfs";
import ManageBookings from "./pages/admin/ManageBookings";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route path="/turfs/:id" element={<TurfDetails />} />

        {/* admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="turfs" element={<ManageTurfs />} />
          <Route path="bookings" element={<ManageBookings />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
