import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import About from "./pages/About";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";
import BecomeHost from "./pages/BecomeHost";
import HostDashboard from "./pages/HostDashboard";

import ChargeAnnaPage from "./pages/ChargeAnnaPage";
import ChargeSaathiPage from "./pages/ChargeSaathiPage";
import VehicleProtocolPage from "./pages/VehicleProtocolPage";
import ReChakraPage from "./pages/ReChakraPage";

import FindAndBook from "./pages/FindAndBook";
function App() {
  return (
    <Routes>

      {/* ALL PAGES WITH NAVBAR */}
      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route
          path="/trip-planner"
          element={<TripPlanner />}
        />

        
        <Route
          path="/about"
          element={<About />}
        />

       
        <Route
          path="/become-host"
          element={<BecomeHost />}
        />

        <Route
          path="/host-dashboard"
          element={<HostDashboard />}
        />

        <Route
          path="/charge-anna"
          element={<ChargeAnnaPage />}
        />

        <Route
          path="/charge-saathi"
          element={<ChargeSaathiPage />}
        />

        <Route
          path="/vehicle-id"
          element={<VehicleProtocolPage />}
        />

        <Route
          path="/rechakra"
          element={<ReChakraPage />}
        />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/book-slot"
  element={<FindAndBook />}
/>
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
        {/* Admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

      </Route>

      {/* WITHOUT NAVBAR */}
      <Route path="/login" element={<Login />} />

      {/* 404 */}
      <Route path="*" element={<h1>Page Not Found</h1>} />
      <Route path="/vehicle-id" element={<VehicleProtocolPage />} />
    </Routes>
  );
}

export default App;