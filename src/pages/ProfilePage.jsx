import { use } from "react";
import AuthContext from "../context/AuthContext";

export default function ProfilePage() {
  const { user, isLoading } = use(AuthContext);
  const { displayName, photoURL, email } = user || {};
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  return (
    <section className="mt-14">
      <div className="flex flex-col justify-center max-w-3xl p-6 shadow-md rounded-xl sm:px-12 bg-primary-500 mx-auto">
        <img
          src={photoURL}
          alt=""
          className="w-32 h-32 mx-auto rounded-full dark:bg-gray-500 aspect-square"
        />
        <div className="space-y-4 text-center divide-y dark:divide-gray-300">
          <div className="my-2 space-y-1">
            <h2 className="text-xl font-semibold sm:text-2xl">{displayName}</h2>
            <p className="px-5 text-xs sm:text-base dark:text-gray-600">
              {email}
            </p>
          </div>
          <form className="flex flex-col md:flex-row justify-center pt-2 space-x-4 align-center max-w-3xl gap-2">
            <div className="space-y-1 text-sm w-full">
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Your name"
                required
                className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
              />
            </div>
            <div className="space-y-1 text-sm w-full">
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Your name"
                required
                className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
              />
            </div>
            <div className="space-y-1 text-sm w-full flex-1">
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Your name"
                required
                className="border-border border rounded-md outline-none px-4 w-full mt-1 py-3 focus:border-info-400 transition-colors duration-300"
              />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
