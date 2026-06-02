import { useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import {
  Home,
  Map,
  Calendar,
  BatteryCharging,
  User,
  LogOut,
  Bell,
  Zap,
  Activity,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", icon: Home, path: "/dashboard" },
    { name: "Trip Planner", icon: Map, path: "/trip-planner" },
    { name: "Book Slot", icon: Calendar, path: "/book-slot" },
    { name: "ReChakra", icon: BatteryCharging, path: "/rechakra" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* 🔹 SIDEBAR */}
      <div className="w-64 bg-white shadow-xl flex flex-col p-6">

        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-green-600 mb-10 cursor-pointer"
        >
          IntelliRide
        </h1>

        <nav className="flex flex-col gap-3">

          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  active
                    ? "bg-green-500 text-white shadow-md"
                    : "text-gray-700 hover:bg-green-50 hover:text-green-600"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}

        </nav>

        {/* LOGOUT */}
        <div className="mt-auto pt-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition w-full"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 MAIN AREA */}
      <div className="flex-1 p-8">

        {/* 🔸 TOPBAR */}
        <div className="flex justify-between items-center mb-10">

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-gray-900"
          >
            Dashboard
          </motion.h2>

          <div className="flex items-center gap-6">

            <Bell className="cursor-pointer hover:text-green-600 transition" />

            {/* USER */}
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow">

              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                {user?.photo ? (
                  <img
                    src={user.photo}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="text-green-600" />
                )}
              </div>

              <div className="text-sm">
                <p className="font-medium text-gray-900">
                  {user?.email}
                </p>
                <p className="text-gray-500 text-xs">
                  {user?.role || "User"}
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* 🔸 STATS */}
        <div className="grid md:grid-cols-3 gap-6">

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-2xl shadow flex items-center gap-4"
          >
            <div className="p-3 bg-green-100 rounded-xl">
              <Calendar className="text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Bookings</p>
              <h3 className="text-2xl font-bold">24</h3>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-2xl shadow flex items-center gap-4"
          >
            <div className="p-3 bg-blue-100 rounded-xl">
              <Map className="text-blue-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Active Stations</p>
              <h3 className="text-2xl font-bold">12</h3>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-2xl shadow flex items-center gap-4"
          >
            <div className="p-3 bg-purple-100 rounded-xl">
              <Zap className="text-purple-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Energy Used</p>
              <h3 className="text-2xl font-bold">320 kWh</h3>
            </div>
          </motion.div>

        </div>

        {/* 🔸 QUICK ACTIONS */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-6">
            Quick Actions
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/book-slot")}
              className="cursor-pointer bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-2xl shadow-lg"
            >
              ⚡ Book Charging Slot
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/trip-planner")}
              className="cursor-pointer bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-2xl shadow-lg"
            >
              🗺️ Plan Trip
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/rechakra")}
              className="cursor-pointer bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg"
            >
              🔋 Battery Swap
            </motion.div>

          </div>
        </div>

        {/* 🔸 RECENT BOOKINGS */}
        <div className="mt-12 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-6">
            Recent Bookings
          </h3>

          <div className="space-y-4">

            <div className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition">
              <div>
                <p className="font-medium">ChargePoint Hub</p>
                <p className="text-sm text-gray-500">Bangalore</p>
              </div>
              <span className="text-sm text-gray-500">
                Today - 10:00 AM
              </span>
            </div>

            <div className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition">
              <div>
                <p className="font-medium">EV Plug Station</p>
                <p className="text-sm text-gray-500">Hyderabad</p>
              </div>
              <span className="text-sm text-gray-500">
                Yesterday - 4:00 PM
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;