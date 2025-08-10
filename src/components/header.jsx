import React from "react";
import Logo from "../assets/img/pizzasapLogo2.png";
import { useState } from "react";
const header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="bg-amber-50 py-2 fixed top-0 w-full z-50">
      <div className="flex justify-between items-center mx-4 sm:mx-16">
        <div className="flex flex-col md:flex-row items-center">
          <img className="w-14" src={Logo} alt="" />
        </div>

        <div className=" gap-4 sm:gap-8 hidden sm:flex">
          <a href="" className="text-lg">
            Home
          </a>
          <a href="" className="text-lg">
            Menu
          </a>
          <a href="" className="text-lg">
            About us
          </a>
          <a href="" className="text-lg">
            Contact us
          </a>
        </div>
        <div className="sm:hidden">
          {isMenuOpen ? (
            <i
              class="fa-solid fa-xmark text-2xl cursor-pointer"
              onClick={toggleMenu}
            ></i>
          ) : (
            <i
              className="fa-solid fa-bars text-2xl cursor-pointer"
              onClick={toggleMenu}
            ></i>
          )}
        </div>
      </div>

      <div
        className={` ${
          isMenuOpen ? "flex" : "hidden"
        } py-3 gap-9 sm:hidden flex flex-col items-center  h-[100dvh] `}
      >
        <a
          href=""
          className="text-lg hover:bg-amber-100 px-40 py-2 rounded-xl transition-colors duration-200"
        >
          Home
        </a>
        <a
          href=""
          className="text-lg  hover:bg-amber-100 px-40 py-2 rounded-xl ransition-colors duration-200"
        >
          Menu
        </a>
        <a
          href=""
          className="text-lg  hover:bg-amber-100 px-40 py-2 rounded-xl ransition-colors duration-200"
        >
          About us
        </a>
        <a
          href=""
          className="text-lg  hover:bg-amber-100 px-40 py-2 rounded-xl ransition-colors duration-200"
        >
          Contact us
        </a>
      </div>
    </div>
  );
};

export default header;
