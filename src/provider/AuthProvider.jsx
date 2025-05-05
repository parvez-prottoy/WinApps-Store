import AuthContext from "../context/AuthContext";
import auth from "../config/firebase.config";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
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
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: "",
  });
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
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
      console.log(userCredential);
      console.log(user);
      setLoading(false);
      toast.success("User created successfully");
      return true;
    } catch (error) {
      setErrorMessage({
        error: error.message,
      });
      console.log(error.message);
      setError(true);
      setLoading(false);
    }
  };
  // logoutUser
  const logoutUser = async () => {
    await auth.signOut();
    setUser(null);
    toast.success("User logged out successfully");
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
