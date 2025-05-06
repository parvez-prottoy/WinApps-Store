import { use, useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import AuthContext from "../context/AuthContext";

export default function SignUpPage() {
  const location = useLocation();
  console.log(location);
  const { registerUser, isLoading, errorMessage, googleSignIn } =
    use(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    photoUrl: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSuccess = await registerUser(formData);
    if (isSuccess) {
      setFormData({
        name: "",
        photoUrl: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      if (location.state) {
        return navigate(location.state);
      }
      navigate("/");
    }
  };
  const handleGoogleSignIn = async () => {
    const isSuccess = await googleSignIn();
    if (isSuccess) {
      if (location.state) {
        return navigate(location.state);
      }
      navigate("/");
    }
  };
  return (
    <div className="container w-full max-w-md p-8 space-y-3 rounded-xl bg-primary-300 mx-auto">
      <h1 className="text-2xl font-bold text-center">Register User</h1>
      {errorMessage.error && (
        <p className="text-red-500 text-center">{errorMessage.error}</p>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1 text-sm">
          <label htmlFor="name" className="text-[15px] text-text font-[400]">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            id="name"
            onChange={handleChange}
            value={formData.name}
            placeholder="Your name"
            required
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
          {errorMessage.name && (
            <p className="text-red-500  mt-2">{errorMessage.name}</p>
          )}
        </div>
        <div className="space-y-1 text-sm">
          <label
            htmlFor="photoUrl"
            className="text-[15px] text-text font-[400]"
          >
            Photo URL
          </label>
          <input
            type="text"
            name="photoUrl"
            id="photoUrl"
            onChange={handleChange}
            value={formData.photoUrl}
            placeholder="Your Photo Url"
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="email" className="text-[15px] text-text font-[400]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={handleChange}
            value={formData.email}
            placeholder="Your email"
            required
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
          {errorMessage.email && (
            <p className="text-red-500  mt-2">{errorMessage.email}</p>
          )}
        </div>
        <div className="space-y-1 text-sm">
          <label
            htmlFor="password"
            className="text-[15px] text-text font-[400]"
          >
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            name="password"
            id="password"
            onChange={handleChange}
            value={formData.password}
            placeholder="Your password"
            required
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
          {errorMessage.password && (
            <p className="text-red-500  mt-2">{errorMessage.password}</p>
          )}
        </div>
        <div className="space-y-1 text-sm">
          <label
            htmlFor="confirm-password"
            className="text-[15px] text-text font-[400]"
          >
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirm-password"
            onChange={handleChange}
            value={formData.confirmPassword}
            placeholder="Your password"
            required
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
          {errorMessage.confirmPassword && (
            <p className="text-red-500  mt-2">{errorMessage.confirmPassword}</p>
          )}
        </div>
        <button
          disabled={isLoading}
          type="submit"
          className="block w-full p-3 text-center rounded-sm bg-info-400 cursor-pointer text-primary-400 font-bold"
        >
          {isLoading ? "Loading..." : "Sign Up"}
        </button>
      </form>
      <div className="flex items-center pt-4 space-x-1">
        <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
        <p className="px-3 text-sm dark:text-gray-600">
          Login with social accounts
        </p>
        <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
      </div>

      <div className="flex  flex-col items-center space-x-4">
        <button
          disabled={isLoading}
          onClick={handleGoogleSignIn}
          className="bg-black text-white rounded-md py-2 px-4 flex items-center gap-[10px] text-[1rem] cursor-pointer"
        >
          <FaGoogle className="text-xl cursor-pointer" />
          {isLoading ? "Loading..." : "Continue with Google"}
        </button>
      </div>
      <p className="text-xs text-center sm:px-6 text-gray-600 flex justify-center gap-1">
        Already have an account?
        <Link
          rel="noopener noreferrer"
          to="/auth/login"
          className="underline text-gray-400 cursor-pointer"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
