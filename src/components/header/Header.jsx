import { Link, NavLink } from "react-router";
import logo from "../../assets/logo.svg";
import { CiLogin } from "react-icons/ci";
import { use } from "react";
import AuthContext from "../../context/AuthContext";

export default function Header() {
  const { user, isLoading, logoutUser } = use(AuthContext);
  const { displayName, photoURL } = user || {};
  return (
    <header className="bg-[#000000] h-[84px] flex items-center">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <Link to="/" className="flex items-center gap-1">
          <img className="w-10 h-10" src={logo} alt="logo" />
          <h4 className="text-2xl font-bold">WinAppsStore</h4>
        </Link>
        {/* NavItems */}
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <NavLink to="/">Apps</NavLink>
          </li>
          <li>
            <NavLink to="/profile">My Profile</NavLink>
          </li>
        </ul>
        {/* Buttons */}
        <div className="hidden sm:block">
          {!isLoading &&
            (!user ? (
              <Link
                to="/auth/login"
                className="btn bg-info-400 text-primary-500 px-6"
              >
                Login <CiLogin />
              </Link>
            ) : (
              user && (
                <div className="flex items-center gap-6">
                  {photoURL ? (
                    <div
                      className="tooltip tooltip-left"
                      data-tip={displayName}
                    >
                      <img
                        className="w-[54px] h-[54px] rounded-full border border-gray-300 cursor-pointer"
                        src={photoURL}
                        alt=""
                      />
                    </div>
                  ) : (
                    displayName && (
                      <div
                        className="tooltip tooltip-left"
                        data-tip={displayName}
                      >
                        <div className="w-10 h-10 bg-primary-300 rounded-full flex items-center justify-center font-bold cursor-pointer">
                          {displayName[0]}
                        </div>
                      </div>
                    )
                  )}
                  <button
                    onClick={logoutUser}
                    className="btn bg-info-400 text-primary-500 px-6"
                  >
                    Logout
                  </button>
                </div>
              )
            ))}
        </div>
      </div>
    </header>
  );
}
