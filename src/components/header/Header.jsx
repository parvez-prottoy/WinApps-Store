import logo from "../../assets/logo.svg";
import { CiLogin } from "react-icons/ci";

export default function Header() {
  return (
    <header className="bg-[#000000] h-[84px] flex items-center">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <div className="flex items-center gap-1">
          <img className="w-10 h-10" src={logo} alt="logo" />
          <h4 className="text-2xl font-bold">WinAppsStore</h4>
        </div>
        {/* NavItems */}
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <a href="#">Apps</a>
          </li>
          <li>
            <a href="#">My Profile</a>
          </li>
        </ul>
        {/* Buttons */}
        <div className="hidden sm:block">
          <button className="btn bg-info-400 text-primary-500 px-6">
            Login <CiLogin />
          </button>
        </div>
      </div>
    </header>
  );
}
