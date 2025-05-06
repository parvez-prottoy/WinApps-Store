import AuthContext from "../context/AuthContext";
import auth from "../config/firebase.config";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  updateProfile,
} from "firebase/auth";
import { useEffect, useState } from "react";
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/formValidation";
import toast from "react-hot-toast";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: "",
  });
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);
  // registerUser
  const registerUser = async ({
    name,
    photoUrl,
    email,
    password,
    confirmPassword,
  }) => {
    setLoading(true);
    setError(false);
    // validations
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmPasswordError = validateConfirmPassword(
      password,
      confirmPassword
    );
    setErrorMessage({
      name: nameError,
      email: emailError,
      password: passwordError,
      confirmPassword: confirmPasswordError,
    });
    if (nameError || emailError || passwordError || confirmPasswordError) {
      setError(true);
      setLoading(false);
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      await updateProfile(user, {
        displayName: name,
        photoURL: photoUrl,
      });
      setUser({
        ...user,
        displayName: name,
        photoURL: photoUrl,
      });
      setLoading(false);
      toast.success("User created successfully");
      return true;
    } catch (error) {
      setErrorMessage((prev) => ({
        ...prev,
        error: error.message,
      }));
      console.log(error.message);
      setError(true);
      setLoading(false);
    }
  };
  // logoutUser
  const logoutUser = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      toast.success("User logged out successfully");
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to log out");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthContext.Provider
      value={{
        isLoading,
        isError,
        errorMessage,
        registerUser,
        user,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
