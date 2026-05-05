import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

      <h1 className="text-4xl font-bold mb-4">Dashboard</h1>

      <p className="mb-2 text-lg">
        Welcome: <span className="font-semibold">{user?.email}</span>
      </p>

      {user?.photo && (
        <img
          src={user.photo}
          alt="profile"
          className="w-20 h-20 rounded-full mb-4"
        />
      )}

      <p className="mb-6 text-gray-600">
        Role: <span className="font-medium">{user?.role}</span>
      </p>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition"
      >
        Logout
      </button>

    </div>
  );
};

export default Dashboard;