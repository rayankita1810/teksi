import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Hamburger from "hamburger-react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="h-16 w-full bg-white flex items-center justify-between px-10 fixed top-0 shadow-md z-50">
      <div className="flex items-center space-x-16">
        <div
          className="cursor-pointer font-Medium font-googleSans text-4xl"
          role="button"
          onClick={() => navigate("/")}
        >
          TEKSI
        </div>
      </div>
      <div className="relative sm:hidden">
        <Hamburger toggled={isOpen} toggle={setOpen} />
        {isOpen && (
          <ul className="dropdown-menu bg-black text-white p-4 absolute top-14 right-0 w-36 rounded-lg shadow-lg flex flex-col items-center">
            <li className="py-2 cursor-pointer hover:bg-gray-900">Home</li>
            <li className="py-2 cursor-pointer hover:bg-gray-900">About</li>
          </ul>
        )}
      </div>

      <div className="hidden sm:flex items-center space-x-2">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-gray-600 font-medium font-googleSans py-2 px-5 rounded-full transition-all duration-500 hover:bg-slate-300 hover:text-gray-900"
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => navigate("/about")}
          className="font-medium font-googleSans py-2 px-5 rounded-full border-2 border-gray-800 transition-all duration-500 hover:bg-gray-700 hover:text-white"
        >
          About Us
        </button>
      </div>
    </div>
  );
};

export default Navbar;
