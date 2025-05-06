import { use, useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import AuthContext from "../context/AuthContext";

export default function LoginPage() {
  const location = useLocation();
  const { loginUser, isLoading, errorMessage, googleSignIn } = use(AuthContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
    const isSuccess = await loginUser(formData);
    if (isSuccess) {
      setFormData({
        email: "",
        password: "",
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
    <div className="container w-full max-w-md  p-8 space-y-3 rounded-xl bg-primary-300 mx-auto">
      <h1 className="text-2xl font-bold text-center">Login User</h1>
      {errorMessage.error && (
        <p className="text-red-500 text-center">{errorMessage.error}</p>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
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
          <div className="flex justify-end text-xs dark:text-gray-600 mt-2">
            <a rel="noopener noreferrer" href="#">
              Forgot Password?
            </a>
          </div>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="block w-full p-3 text-center rounded-sm bg-info-400 cursor-pointer text-primary-400 font-bold"
        >
          {isLoading ? "Loading..." : "Login"}
        </button>
      </form>
      <div className="flex items-center pt-4 space-x-1">
        <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
        <p className="px-3 text-sm dark:text-gray-600">
          Login with social accounts
        </p>
        <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
      </div>
      <div className="flex justify-center space-x-4">
        <button
          onClick={handleGoogleSignIn}
          className="bg-black text-white rounded-md py-2 px-4 flex items-center gap-[10px] text-[1rem] cursor-pointer"
        >
          <FaGoogle className="text-xl cursor-pointer" />
          {isLoading ? "Loading..." : "Sign in with Google"}
        </button>
      </div>
      <p className="text-xs text-center sm:px-6 text-gray-600 flex justify-center gap-1">
        Don't have an account?
        <button
          onClick={() => navigate("/auth/register", { state: location.state })}
          rel="noopener noreferrer"
          to="/auth/register"
          className="underline text-gray-400 cursor-pointer"
        >
          Sign up
        </button>
      </p>
    </div>
  );
}
