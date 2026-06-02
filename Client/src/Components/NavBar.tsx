import React from "react";
import logo from "../assets/logo.png";
import avi from "../assets/Group 6.png";
import { Link, useLocation } from "react-router-dom";

const NavBar: React.FC = () => {
  const location = useLocation();
  // useEffect(() => {
  //  console.log(location.pathname);
  // });

  const allLinks = () => {
    return location.pathname === "/" ? (
      <>
        <Link to="/newTask" className="text-[#292929] font-medium text-2xl">
          New Tasks
        </Link>
        <Link to="./myTask" className="text-[#292929] font-medium text-2xl">
          <p>All Tasks</p>{" "}
        </Link>
      </>
    ) : location.pathname === "/myTask" ? (
      <Link to="/newTask" className="text-[#292929] font-medium text-2xl">
        New Tasks
      </Link>
    ) : location.pathname === "/newTask" ? (
      <Link to="./myTask" className="text-[#292929] font-medium text-2xl">
        <p>All Tasks</p>{" "}
      </Link>
    ) : location.pathname === "/editTask" ? (
      <Link to="./myTask" className="text-[#292929] font-medium text-2xl">
        <p>All Tasks</p>{" "}
      </Link>
    ) : null;
  };

  return (
    <nav className="border-b border-gray-500 bg-[#FFFFFF] sticky z-20 w-360 mx-auto">
      <div className="flex w-300 justify-between px-6 py-5 items-center mx-auto md:px:16">
        <Link to="/">
          <div className="flex items-center gap-5">
            <img src={logo} alt="" className="w-12" />

            <p className="font-semibold md:text-3xl no-underline text-[#2D0050]">
              TaskDuty
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-10">
          {allLinks()}
          <img src={avi} alt="" />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
