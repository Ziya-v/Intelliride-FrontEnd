import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect
  useEffect(() => {
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [user, navigate]);

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      redirectUser(result.user.email);
    } catch (err) {
      setError("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  // Email Auth
  const handleEmailAuth = async () => {
    try {
      setLoading(true);

      let result;

      if (isSignup) {
        result = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        result = await signInWithEmailAndPassword(auth, email, password);
      }

      redirectUser(result.user.email);
    } catch (err) {
      if (err.code === "auth/invalid-credential") {
        setError("Invalid email or password");
      } else if (err.code === "auth/email-already-in-use") {
        setError("Email already exists");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE (Branding) */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-green-500 to-green-700 text-white items-center justify-center p-10">
        <div className="max-w-md">
          <h1 className="text-5xl font-black leading-tight">
            Welcome to IntelliRide ⚡
          </h1>

          <p className="mt-6 text-lg text-green-100">
            Plan EV journeys, find charging stations,
            and book slots instantly with smart AI-powered routing.
          </p>

          <div className="mt-10 space-y-4 text-green-100">
            <p>✔ Smart Trip Planning</p>
            <p>✔ Real-time Charging Stations</p>
            <p>✔ Instant Slot Booking</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (FORM) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6">

        <div className="w-full max-w-md">

          {/* LOGO */}
          <h1 className="text-3xl font-black text-green-600 mb-6 text-center">
            IntelliRide
          </h1>

          {/* CARD */}
          <div className="bg-white shadow-xl rounded-3xl p-8 space-y-6">

            {/* TOGGLE */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setIsSignup(false)}
                className={`w-1/2 py-2 rounded-xl font-semibold ${
                  !isSignup ? "bg-white shadow" : ""
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setIsSignup(true)}
                className={`w-1/2 py-2 rounded-xl font-semibold ${
                  isSignup ? "bg-white shadow" : ""
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* GOOGLE BUTTON */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border py-3 rounded-xl hover:bg-gray-50 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5"
              />
              Continue with Google
            </button>

            <div className="text-center text-gray-400 text-sm">
              OR
            </div>

            {/* EMAIL INPUT */}
            <div className="space-y-4">

              <input
                type="email"
                placeholder="Email address"
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                onChange={(e) => setEmail(e.target.value.trim())}
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>

            {/* ERROR */}
            {error && (
              <p className="text-red-500 text-sm text-center">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              onClick={handleEmailAuth}
              disabled={loading}
              className={`w-full py-3 rounded-xl text-white font-semibold transition ${
                loading
                  ? "bg-gray-400"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {loading
                ? "Please wait..."
                : isSignup
                ? "Create Account"
                : "Login"}
            </button>

          </div>

          {/* FOOTER */}
          <p className="text-center text-gray-400 text-sm mt-6">
            By continuing, you agree to IntelliRide terms.
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;