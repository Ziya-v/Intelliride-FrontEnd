import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50">
      <h1 className="text-4xl font-bold text-red-600 mb-4">
        Admin Dashboard
      </h1>

      <p className="mb-6">You have admin privileges 🔐</p>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-6 py-2 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
};

export default AdminDashboard;