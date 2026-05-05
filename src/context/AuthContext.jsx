import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase";

const AuthContext = createContext();

export const useAuth = () =>
  useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (firebaseUser) => {

          if (firebaseUser) {

            const role =
              firebaseUser.email ===
              "admin@gmail.com"
                ? "admin"
                : "user";

            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              role,
              photo: firebaseUser.photoURL,
              name: firebaseUser.displayName,
            });

          } else {
            setUser(null);
          }

          setLoading(false);
        }
      );

    return () => unsubscribe();

  }, []);

  // Logout
  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};