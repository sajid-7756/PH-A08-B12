import { Link, NavLink } from "react-router";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { Github } from "lucide-react";

const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="container mx-auto flex">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
                <li>
                  <NavLink to={"/apps"}>Apps</NavLink>
                </li>
                <li>
                  <NavLink to={"/installation"}>Installation</NavLink>
                </li>
              </ul>
            </div>
            <Link to={"/"} className="text-xl">
              <div className="flex items-center gap-2 text-[#632EE3] font-semibold cursor-pointer">
                <img className="h-10 animate-pulse-glow" src={logo} alt="logo" />
                <h3 className="font-extrabold">HERO.IO</h3>
              </div>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <NavLink to={"/"}>Home</NavLink>
              </li>
              <li>
                <NavLink to={"/apps"}>Apps</NavLink>
              </li>
              <li>
                <NavLink to={"/installation"}>Installation</NavLink>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <a
              href="https://github.com/sajid-7756"
              target="_blank"
              className="btn text-white border-none bg-linear-to-r from-[#632EE3]/80 to-[#9F62F2]/80"
            >
              <Github /> Contribute
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
