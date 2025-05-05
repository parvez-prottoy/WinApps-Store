import { use } from "react";
import { FaGoogle, FaGithub, FaFacebook } from "react-icons/fa";
import { Link } from "react-router";
import AuthContext from "../context/AuthContext";

export default function SignUpPage() {
  const { name } = use(AuthContext);
  console.log(name);
  return (
    <div className="container w-full max-w-md p-8 space-y-3 rounded-xl bg-primary-300 mx-auto">
      <h1 className="text-2xl font-bold text-center">Register User</h1>
      <form noValidate="" action="" className="space-y-6">
        <div className="space-y-1 text-sm">
          <label htmlFor="name" className="text-[15px] text-text font-[400]">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Your name"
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
            placeholder="Your email"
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
            placeholder="Your password"
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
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
            placeholder="Your password"
            className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
          />
        </div>
        <button className="block w-full p-3 text-center rounded-sm bg-info-400 cursor-pointer text-primary-400 font-bold">
          Sign Up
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
        <button aria-label="Log in with Google" className="p-3 rounded-sm">
          <FaGoogle className="text-2xl cursor-pointer" />
        </button>
        <button aria-label="Log in with Twitter" className="p-3 rounded-sm">
          <FaGithub className="text-2xl cursor-pointer" />
        </button>
        <button aria-label="Log in with GitHub" className="p-3 rounded-sm">
          <FaFacebook className="text-2xl cursor-pointer" />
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
